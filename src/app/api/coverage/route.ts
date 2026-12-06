import { randomUUID } from "node:crypto";
import { siteConfig } from "../../../../config/site";
import { analyzeCoverage, isLayout, type Sector } from "@/lib/coverage-math";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const buckets = new Map<string, number[]>();

const SECTORS = new Set<Sector>(["home", "office", "factory", "campus"]);
const LOCALES = new Set(["en", "am", "ar"]);

const ALLOWED_MIME = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "application/octet-stream",
  "image/vnd.dwg",
  "application/acad",
  "application/dxf",
  "image/vnd.dxf",
  "application/x-dxf",
]);

const ALLOWED_EXT = new Set([
  "pdf",
  "png",
  "jpg",
  "jpeg",
  "webp",
  "dwg",
  "dxf",
]);

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const ip = forwarded.split(",")[0]?.trim();
    if (ip) return ip;
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function allowRequest(ip: string) {
  const now = Date.now();
  const recent = (buckets.get(ip) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    buckets.set(ip, recent);
    return false;
  }
  recent.push(now);
  buckets.set(ip, recent);
  if (buckets.size > 2000) {
    for (const [key, stamps] of buckets) {
      if (stamps.every((stamp) => now - stamp >= WINDOW_MS)) buckets.delete(key);
    }
  }
  return true;
}

function ok(stored: boolean) {
  return Response.json({ ok: true, stored, whatsappUrl: siteConfig.whatsappUrl });
}

function text(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function extensionOf(name: string) {
  const parts = name.toLowerCase().split(".");
  return parts.length > 1 ? (parts.at(-1) ?? "") : "";
}

function isAllowedPlanFile(file: File) {
  if (file.size <= 0 || file.size > MAX_FILE_BYTES) return false;
  const ext = extensionOf(file.name);
  if (!ALLOWED_EXT.has(ext)) return false;
  if (!file.type) return true;
  return ALLOWED_MIME.has(file.type) || file.type === "image/jpg";
}

function safeFileName(name: string) {
  return name.replace(/[^\w.\-]+/g, "_").slice(0, 120) || "site-plan";
}

export async function POST(request: Request) {
  if (!allowRequest(clientIp(request))) {
    return Response.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  const form = await request.formData().catch(() => null);
  if (!form) {
    return Response.json({ error: "Missing fields" }, { status: 400 });
  }

  if (text(form.get("company_website"))) {
    return ok(false);
  }

  const name = text(form.get("name"));
  const phone = text(form.get("phone"));
  const email = text(form.get("email"));
  const notes = text(form.get("notes")) || null;
  const scaleNote = text(form.get("scale_note")) || null;
  const language = LOCALES.has(text(form.get("language")))
    ? text(form.get("language"))
    : "";
  const phoneDigits = phone.replace(/\D/g, "");

  let layout: unknown = null;
  try {
    layout = JSON.parse(text(form.get("layout")) || "null");
  } catch {
    layout = null;
  }

  const coveragePercentRaw = Number(text(form.get("coverage_percent")));
  const cameraCountRaw = Number(text(form.get("camera_count")));

  const planFile = form.get("plan_file");
  const file = planFile instanceof File && planFile.size > 0 ? planFile : null;

  if (file && !isAllowedPlanFile(file)) {
    return Response.json(
      { error: "Unsupported site plan file" },
      { status: 400 },
    );
  }

  if (
    name.length < 2 ||
    name.length > 120 ||
    phoneDigits.length < 6 ||
    phoneDigits.length > 15 ||
    email.length > 200 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !language ||
    (notes !== null && notes.length > 2000) ||
    (scaleNote !== null && scaleNote.length > 500) ||
    !Number.isFinite(cameraCountRaw) ||
    !Number.isFinite(coveragePercentRaw) ||
    coveragePercentRaw < 0 ||
    coveragePercentRaw > 100 ||
    !isLayout(layout) ||
    !SECTORS.has(layout.sector)
  ) {
    return Response.json({ error: "Missing fields" }, { status: 400 });
  }

  const analysis = analyzeCoverage(layout);

  if (!isSupabaseConfigured()) return ok(false);

  const supabase = await createClient();
  if (!supabase) return ok(false);

  let planFilePath: string | null = null;
  let planFileName: string | null = null;
  let planFileMime: string | null = null;

  if (file) {
    const ext = extensionOf(file.name) || "bin";
    planFilePath = `uploads/${randomUUID()}.${ext}`;
    planFileName = safeFileName(file.name);
    planFileMime = file.type || "application/octet-stream";

    const bytes = Buffer.from(await file.arrayBuffer());
    const { error: uploadError } = await supabase.storage
      .from("site-plans")
      .upload(planFilePath, bytes, {
        contentType: planFileMime,
        upsert: false,
      });

    if (uploadError) {
      return Response.json(
        { error: "Could not store site plan file" },
        { status: 500 },
      );
    }
  }

  const { error } = await supabase.from("coverage_requests").insert({
    name,
    phone,
    email,
    notes,
    sector: layout.sector,
    layout,
    camera_count: layout.cameras.length,
    coverage_percent: analysis.percent,
    language,
    plan_file_path: planFilePath,
    plan_file_name: planFileName,
    plan_file_mime: planFileMime,
    scale_note: scaleNote,
  });

  if (error) {
    if (planFilePath) {
      await supabase.storage.from("site-plans").remove([planFilePath]);
    }
    return Response.json({ error: "Could not store layout" }, { status: 500 });
  }

  return ok(true);
}
