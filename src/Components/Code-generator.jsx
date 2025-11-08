import React, { useState } from "react";
import QRCode from "react-qr-code";

const QRCodeGenerator = () => {
  const [type, setType] = useState("url");
  const [value, setValue] = useState("");
  const [qrValue, setQrValue] = useState("");

  const generateQRValue = () => {
    switch (type) {
      case "text":
        return value;
      case "url":
        return value.startsWith("http") ? value : `https://${value}`;
      case "contact":
        return `BEGIN:VCARD
         VERSION:3.0
         FN:${value.name || ""}
         TEL:${value.phone || ""}
         EMAIL:${value.email || ""}
         END:VCARD`;
      case "sms":
        return `SMSTO:${value.number}:${value.message}`;
      case "email":
        return `mailto:${value.email}?subject=${value.subject}&body=${value.body}`;
      case "wifi":
        return `WIFI:S:${value.ssid};T:${value.type};P:${value.password};;`;
      default:
        return value;
    }
  };

  const handleGenerate = () => {
    setQrValue(generateQRValue());
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">QR Code Generator</h1>

        <select
          className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setValue("");
            setQrValue("");
          }}
        >
          <option value="text">Text</option>
          <option value="url">URL</option>
          <option value="contact">Contact</option>
          <option value="sms">SMS</option>
          <option value="email">Email</option>
          <option value="wifi">Wi-Fi</option>
        </select>

        <div className="space-y-3 mb-4">
          {type === "contact" ? (
            <div className="space-y-2">
              <input
                placeholder="Full Name"
                className="w-full p-2 border rounded-lg"
                value={value.name || ""}
                onChange={(e) => setValue({ ...value, name: e.target.value })}
              />
              <input
                placeholder="Phone"
                className="w-full p-2 border rounded-lg"
                value={value.phone || ""}
                onChange={(e) => setValue({ ...value, phone: e.target.value })}
              />
              <input
                placeholder="Email"
                className="w-full p-2 border rounded-lg"
                value={value.email || ""}
                onChange={(e) => setValue({ ...value, email: e.target.value })}
              />
            </div>
          ) : type === "sms" ? (
            <div className="space-y-2">
              <input
                placeholder="Phone Number"
                className="w-full p-2 border rounded-lg"
                value={value.number || ""}
                onChange={(e) => setValue({ ...value, number: e.target.value })}
              />
              <input
                placeholder="Message"
                className="w-full p-2 border rounded-lg"
                value={value.message || ""}
                onChange={(e) => setValue({ ...value, message: e.target.value })}
              />
            </div>
          ) : type === "email" ? (
            <div className="space-y-2">
              <input
                placeholder="Email"
                className="w-full p-2 border rounded-lg"
                value={value.email || ""}
                onChange={(e) => setValue({ ...value, email: e.target.value })}
              />
              <input
                placeholder="Subject"
                className="w-full p-2 border rounded-lg"
                value={value.subject || ""}
                onChange={(e) => setValue({ ...value, subject: e.target.value })}
              />
              <input
                placeholder="Body"
                className="w-full p-2 border rounded-lg"
                value={value.body || ""}
                onChange={(e) => setValue({ ...value, body: e.target.value })}
              />
            </div>
          ) : type === "wifi" ? (
            <div className="space-y-2">
              <input
                placeholder="SSID"
                className="w-full p-2 border rounded-lg"
                value={value.ssid || ""}
                onChange={(e) => setValue({ ...value, ssid: e.target.value })}
              />
              <input
                placeholder="Password"
                className="w-full p-2 border rounded-lg"
                value={value.password || ""}
                onChange={(e) => setValue({ ...value, password: e.target.value })}
              />
              <input
                placeholder="Type (WPA/WEP)"
                className="w-full p-2 border rounded-lg"
                value={value.type || ""}
                onChange={(e) => setValue({ ...value, type: e.target.value })}
              />
            </div>
          ) : (
            <input
              type="text"
              placeholder="Enter value"
              className="w-full p-2 border rounded-lg"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          )}
        </div>

        <button
          onClick={handleGenerate}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          Generate QR Code
        </button>

        {qrValue && (
          <div className="mt-6 flex justify-center">
            <QRCode value={qrValue} />
          </div>
        )}
      </div>
    </div>
  );
};

export default QRCodeGenerator;
