"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAccount } from "wagmi";
import { useWriteContract } from "wagmi";
import { SoulboundDegreeABI } from "@/lib/SoulboundDegreeABI";
import { uploadFileToPinata, uploadJsonToPinata } from "@/lib/pinata";
import { ethers } from "ethers";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export function MintForm() {
  const { address } = useAccount();
  const { writeContract, isPending, isSuccess, isError, error } = useWriteContract();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedFile) {
      alert("Please select an image for the degree.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const studentAddress = formData.get("studentAddress") as string;
    const studentName = formData.get("studentName") as string;
    const degreeName = formData.get("degreeName") as string;
    const major = formData.get("major") as string;
    const universityName = formData.get("universityName") as string;

    const imageHash = await uploadFileToPinata(selectedFile);
    const imageUrl = `https://gateway.pinata.cloud/ipfs/${imageHash}`;

    const metadata = {
      name: degreeName,
      description: `A degree for ${studentName} in ${major}`,
      image: imageUrl,
      attributes: [
        { trait_type: "Student Name", value: studentName },
        { trait_type: "Degree", value: degreeName },
        { trait_type: "Major", value: major },
        { trait_type: "University", value: universityName },
      ],
    };

    const metadataHash = await uploadJsonToPinata(metadata);
    const metadataURI = `https://gateway.pinata.cloud/ipfs/${metadataHash}`;
    const contractMetadataHash = ethers.keccak256(ethers.toUtf8Bytes(JSON.stringify(metadata)));

    writeContract({
      address: "0x1c44bDfd995Ece980f15adEbA370808Cd261adea", // Replace with your contract address
      abi: SoulboundDegreeABI,
      functionName: "mintDegree",
      args: [studentAddress, metadataURI, contractMetadataHash],
    });
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Mint a New Degree</CardTitle>
        <CardDescription>Fill in the details below to issue a new soulbound degree NFT.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="studentAddress">Student Wallet Address</Label>
            <Input id="studentAddress" name="studentAddress" placeholder="0x..." required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="studentName">Student Name</Label>
            <Input id="studentName" name="studentName" placeholder="John Doe" required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="degreeName">Degree Name</Label>
            <Input id="degreeName" name="degreeName" placeholder="Bachelor of Science" required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="major">Major</Label>
            <Input id="major" name="major" placeholder="Computer Science" required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="universityName">University Name</Label>
            <Input id="universityName" name="universityName" placeholder="University of Example" required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="degreeImage">Degree Image</Label>
            <Input id="degreeImage" type="file" onChange={handleFileChange} required />
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button type="submit" disabled={isPending}>
            {isPending ? "Minting..." : "Mint Degree"}
          </Button>
          {isSuccess && <div>Successfully minted!</div>}
          {isError && <div>Error: {error?.message}</div>}
        </CardFooter>
      </form>
    </Card>
  );
}