import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Download Morph — cargo, curl, or GitHub releases",
  description:
    "Install Morph with the checksum-verified one-line installer, cargo install morphc from crates.io, or a prebuilt binary from GitHub releases. Run morph doctor, morph new, morph install, and morph dev to build your first app.",
  openGraph: {
    title: "Download Morph — cargo, curl, or GitHub releases",
    description:
      "Every way to install Morph 0.5.1: checksum-verified curl installer, Cargo from crates.io, or prebuilt binaries for Linux, macOS, and Windows, plus first-project setup.",
    type: "website",
  },
  alternates: {
    canonical: "/download",
  },
};

export default function DownloadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
