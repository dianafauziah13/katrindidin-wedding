import React, { useState } from "react";

const GiftSection = () => {
  const danaNumber = "085846437813";
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(danaNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // reset setelah 2 detik
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <section
      className="gift-fullbg d-flex flex-column justify-content-center align-items-center text-white"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <div className="text-center p-4 gift-box">
        {/* Ganti FaGift dengan gambar */}
        <img
          src="/img/gift-box.png" // taruh icon hadiah di folder public/img
          alt="Gift Icon"
          style={{ width: "50px", height: "50px", marginBottom: "15px" }}
        />
        <h3 className="mb-3">Wedding Gift</h3>
        <p className="mb-3">
          Bagi Bapak/Ibu/Saudara/i yang ingin memberikan tanda kasih,
          dapat melalui:
        </p>
        <div className="dana-box p-3 rounded">
          <img
            src="/img/logo-dana.png"
            alt="Dana"
            style={{ height: "40px", marginBottom: "10px" }}
          />
          <p className="mb-0">Nomor Dana:</p>
          <h5 className="fw-bold">{danaNumber}</h5>
          <p className="small">a.n Katrin Sefti Fahira</p>

          {/* Tombol Copy */}
          <button
            className="btn btn-sm btn-light mt-2"
            onClick={copyToClipboard}
          >
            {copied ? "Copied!" : "Copy Number"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default GiftSection;
