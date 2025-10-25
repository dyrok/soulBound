# 🚀 Soulbound Degree NFT DApp (Hoodi testnet, ETH USD)
_“Get your degree, get your drip. Soulbound, untransferable, forever flex.”_

## Stack
- **Frontend:** Next.js, TypeScript, ReactBits, Tailwind, shadcn
- **Smart Contracts:** Solidity (ERC-721 Soulbound mod)
- **UX:** Three dashboards + fire landing page
- **Network:** Hoodi testnet (1 ETH USD faucet in wallet)

---

## 📋 Features

1. **Landing Page**  
   - Build with ReactBits, Tailwind, shadcn.  
   - Big fat logo + three main buttons:
     - **University Dashboard**  
     - **Student Dashboard**  
     - **Employer Dashboard (Verify)**  
   - Each button slaps you straight into their respective dashboard.

2. **Dashboards**
   - **University** (issuer)
     - Connect wallet → mint soulbound degree NFT to student by address.
     - Form: Student info, degree details, metadata upload (IPFS).
     - Table: All issued tokens, revoke/burn option.
     - Show txn status, block explorer link.
   - **Student** (viewer)
     - Connect wallet → auto fetch & list "owned" degree NFTs.
     - Display metadata: name, degree, issuer, date, expiry.
     - Pretty card UI with shadcn and Tailwind sauce.
   - **Employer** (verifier)
     - Simple form: enter token ID or student wallet.
     - Fetch from contract; display metadata, verify non-transferable via lock flag.
     - Show event log (issued, revoked), pin issuer contract (trust registry).

3. **Smart Contract**
   - ERC-721, override transferFrom/safeTransferFrom to revert (Soulbound/EIP-5192 style).
   - Roles: REGISTRAR, AUDITOR, ADMIN (OpenZeppelin AccessControl).
   - mintDegree(to, metadataURI, hash); revokeDegree(tokenId).
   - Events: DegreeIssued, DegreeRevoked.
   - TokenURI points to IPFS JSON; hash verification.

---

## 🛠 Setup & Commands

```


# Run Next.js frontend

yarn install
yarn dev

# Compile Solidity smart contract

npx hardhat compile
npx hardhat test

# Deploy contract to Hoodi testnet

npx hardhat run scripts/deploy.ts --network hoodi

# Environment variables

# .env.local for Next.js (Wallet, Provider, Contract address, IPFS gateway)

# Configure shadcn UI + ReactBits

yarn add @shadcn/ui reactbits
yarn add tailwindcss postcss autoprefixer
npx tailwindcss init

# IPFS CLI for metadata upload

npm install -g ipfs-http-client
node scripts/uploadMetadata.js

```

---

## 📄 File Structure

```

/contracts
/SoulboundDegree.sol
/pages
/index.tsx            \# landing with 3 buttons (ReactBits, shadcn)
/university.tsx       \# dashboard: issue degrees
/student.tsx          \# dashboard: view degrees
/employer.tsx         \# dashboard: verify
/components
/DegreeCard.tsx
/MintForm.tsx
/VerifyForm.tsx
/scripts
/deploy.ts
/uploadMetadata.js
/styles
/tailwind.config.js
.env.local

```

---

## 🔮 Notes

- Landing: Use ReactBits for chunky modern main buttons.  
- All pages mobile responsive, Tailwind all the way.  
- Contract deployed and address hardcoded in .env for dashboard use.
- Use wagmi/ethers on frontend for wallet stuff, contract calls.
- Add toast for txn status, error handling for brainrot devs.
- Employer page: contract address selection for trust.
- All metadata on IPFS; gates grades and PII.
- Add basic wallet connect flow and explorer link for flex.

---

## 💀 Bruh, Read this!

- Non-transferable: smart contract reverts transfer attempts, only issuer/burn allowed.
- Revocation: issuer can burn degrees and emit event, grads can’t.
- Ops: each dashboard lit AF, UX isn’t trash.
- Deploy, ship, drop. ETH in hoodi testnet bankrolls the gig.

---

## 🧃 Next Steps

- Deploy contract on Hoodi.
- Get issuer wallet active.
- Ship landing + 3 dashboards.
- Test minting, viewing, verifying.
- Go flex on LinkedIn, your degree NFT is valid, gas.

---


