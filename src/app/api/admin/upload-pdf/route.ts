import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const MAX_PDF_BYTES = 15 * 1024 * 1024; // 15 MB

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const formData = await req.formData().catch(() => null);
  const file = formData?.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "File PDF wajib dipilih." },
      { status: 400 }
    );
  }

  if (
    file.type !== "application/pdf" &&
    !file.name.toLowerCase().endsWith(".pdf")
  ) {
    return NextResponse.json(
      { error: "File harus berformat PDF (.pdf)." },
      { status: 400 }
    );
  }

  if (file.size === 0 || file.size > MAX_PDF_BYTES) {
    return NextResponse.json(
      { error: "Ukuran PDF maksimal 15 MB." },
      { status: 400 }
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const created = await prisma.uploadedPdf.create({
    data: {
      filename: file.name,
      mimeType: "application/pdf",
      data: buffer,
      sizeBytes: buffer.length,
    },
    select: { id: true, filename: true, sizeBytes: true },
  });

  return NextResponse.json(
    {
      url: `/api/materi-files/${created.id}`,
      filename: created.filename,
      sizeBytes: created.sizeBytes,
    },
    { status: 201 }
  );
}
