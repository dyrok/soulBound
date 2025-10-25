
const PINATA_API_KEY = process.env.NEXT_PUBLIC_PINATA_API_KEY;
const PINATA_API_SECRET = process.env.NEXT_PUBLIC_PINATA_API_SECRET;

if (!PINATA_API_KEY || !PINATA_API_SECRET) {
  throw new Error("NEXT_PUBLIC_PINATA_API_KEY and NEXT_PUBLIC_PINATA_API_SECRET must be set in .env.local");
}

export async function uploadFileToPinata(file: File): Promise<string> {
  const url = `https://api.pinata.cloud/pinning/pinFileToIPFS`;
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'pinata_api_key': PINATA_API_KEY as string,
      'pinata_secret_api_key': PINATA_API_SECRET as string,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to upload file to Pinata");
  }

  const result = await response.json();
  return result.IpfsHash;
}

export async function uploadJsonToPinata(json: Record<string, unknown>): Promise<string> {
  const url = `https://api.pinata.cloud/pinning/pinJSONToIPFS`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'pinata_api_key': PINATA_API_KEY as string,
      'pinata_secret_api_key': PINATA_API_SECRET as string,
    },
    body: JSON.stringify({ pinataContent: json }),
  });

  if (!response.ok) {
    throw new Error("Failed to upload JSON to Pinata");
  }

  const result = await response.json();
  return result.IpfsHash;
}
