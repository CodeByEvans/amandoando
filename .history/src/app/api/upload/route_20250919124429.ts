import { type NextRequest, NextResponse } from "next/server";
import { uploadToCloudinary } from "@/src/lib/cloudinary";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll("files") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    if (files.length > 5) {
      return NextResponse.json(
        { error: "Maximum 5 files allowed" },
        { status: 400 }
      );
    }

    const uploadPromises = files.map(async (file) => {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        throw new Error(`File ${file.name} is not an image`);
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        throw new Error(`File ${file.name} is too large (max 5MB)`);
      }

      // Convert file to buffer
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Upload to Cloudinary
      const result = await uploadToCloudinary(buffer, {
        folder: "amandoando-products",
        public_id: `${Date.now()}-${file.name.replace(/\.[^/.]+$/, "")}`,
      });

      return {
        url: result.secure_url,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
      };
    });

    const uploadResults = await Promise.all(uploadPromises);

    return NextResponse.json({
      success: true,
      images: uploadResults,
    });
  } catch (error) {
    console.error("Error uploading images:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Error uploading images",
      },
      { status: 500 }
    );
  }
}
