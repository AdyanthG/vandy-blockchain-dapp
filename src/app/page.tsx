"use client";

import { useEffect, useState } from "react";
import { client } from "../utils/client";
import abi from "../../abi.json";

const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`;

export default function Home() {
  const [msg, setMsg] = useState<string>("loading...");
  const [error, setError] = useState<string | null>(null);

  // ✅ Debug logs here
  console.log("RPC URL:", process.env.NEXT_PUBLIC_RPC_URL);
  console.log("Contract Address:", contractAddress);

  useEffect(() => {
    (async () => {
      try {
        const data = await client.readContract({
          address: contractAddress,
          abi,
          functionName: "message",
        });
        setMsg(String(data));
      } catch (e: any) {
        console.error("❌ Error reading contract:", e);
        setError("Failed to read contract. Check address/RPC/ABI.");
      }
    })();
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: "system-ui, sans-serif",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
        Vandy Blockchain dApp 🚀
      </h1>
      <p style={{ fontSize: "1.2rem", opacity: 0.8 }}>
        Smart Contract says:
      </p>
      {error ? (
        <p style={{ color: "red", marginTop: "1rem" }}>{error}</p>
      ) : (
        <h2 style={{ fontSize: "1.5rem", marginTop: "0.5rem" }}>{msg}</h2>
      )}
      <p style={{ marginTop: "2rem", fontSize: "0.9rem", opacity: 0.6 }}>
        Contract: {contractAddress}
      </p>
    </main>
  );
}
