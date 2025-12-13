"use client";
import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { color, motion } from "framer-motion";

const EMAILJS_SERVICE_ID = "service_3zs2ryg";
const EMAILJS_TEMPLATE_ID = "template_842fdws";
const EMAILJS_PUBLIC_KEY = "A7XF6wuzZUQHzyxyx";

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#fff",
    fontFamily:
      "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    padding: "16px",
  },
  container: {
    width: "100%",
    maxWidth: "920px",
    boxShadow: "0 6px 18px rgba(10,20,30,0.06)",
    borderRadius: "12px",
    padding: "20px",
    background: "#ffffff",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 360px",
    gap: "24px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "12px 14px",
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #e6e6e6",
    outline: "none",
    transition: "box-shadow .18s ease, border-color .18s ease",
    fontSize: "14px",
    color: "#8D99AE",
    background: "#E8F1F2",
  },
  label: { fontSize: "13px", color: "#2C3539" },
  calcBtn: {
    padding: "12px",
    width: "100%",
    borderRadius: "10px",
    border: "none",
    background: "#00798C",
    color: "#fff",
    cursor: "pointer",
  },
  card: {
    border: "1px solid #f0f0f0",
    borderRadius: "10px",
    padding: "18px",
    background: "#fafafa",
    color: "#2C3539",
  },
  responsive: `
      @media (max-width: 900px) {
        .grid {
          grid-template-columns: 1fr !important;
        }
        .card {
          margin-top: 20px;
        }
      }

      @media (max-width: 480px) {
        .container {
          padding: 14px !important;
        }
        .card {
          padding: 14px !important;
        }
        input, select, button {
          font-size: 14px !important;
        }
      }
  `,
};

export default function Page() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [brand, setBrand] = useState("");
  const [websiteType, setWebsiteType] = useState("");
  const [stack, setStack] = useState("");
  const [extraPages, setExtraPages] = useState(0);

  const [basePrice, setBasePrice] = useState(null);
  const [extraPageCost, setExtraPageCost] = useState(0);
  const [total, setTotal] = useState(null);
  const [message, setMessage] = useState(null);
  const [sending, setSending] = useState(false);

  const ecommerceBase = {
    Shopify: 3500,
    "Next.js Ecommerce": 40000,
  };
  const lpBase = {
    WordPress: 2000,
    Framer: 5000,
    "Next.js": 9000,
  };
  const extraCostMap = {
    Shopify: 300,
    WordPress: 300,
    Framer: 300,
    "Next.js": 500,
    "Next.js Ecommerce": 500,
  };

  const ecommerceStacks = Object.keys(ecommerceBase);
  const lpStacks = Object.keys(lpBase);

  useEffect(() => {
    setStack("");
    setBasePrice(null);
    setExtraPageCost(0);
    setTotal(null);
    setMessage(null);
  }, [websiteType]);

  useEffect(() => {
    if (!stack) {
      setBasePrice(null);
      setExtraPageCost(0);
      setTotal(null);
      return;
    }

    const bp = ecommerceBase[stack] ?? lpBase[stack] ?? null;
    const epc = extraCostMap[stack] ?? 0;

    setBasePrice(bp);
    setExtraPageCost(epc);
    setTotal(bp != null ? bp + extraPages * epc : null);
  }, [stack, extraPages]);

  function validate() {
    if (!name.trim()) return "Please enter your name.";
    if (!email.trim()) return "Please enter your email.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
      return "Please enter a valid email.";
    if (!phone.trim()) return "Please enter your phone number.";
    if (!brand.trim()) return "Please enter your brand name.";
    if (!websiteType) return "Please select a website type.";
    if (websiteType !== "Other" && !stack)
      return "Please select a technology/stack.";
    if (extraPages < 0) return "Extra pages can't be negative.";
    return null;
  }

  async function handleCalculateAndSend(e) {
    e.preventDefault();
    setMessage(null);

    const err = validate();
    if (err) return setMessage(err);

    if (websiteType === "Other") {
      setMessage("We will contact you with your custom quote.");
    }

    const timestamp = new Date().toISOString();
    const base = basePrice || 0;
    const epc = extraPageCost;
    const extraPagesDetail =
      websiteType === "Other"
        ? "N/A"
        : `${extraPages} x ${epc} = ₹${extraPages * epc}`;
    const totalCost = websiteType === "Other" ? 0 : base + extraPages * epc;

    const templateParams = {
      user_name: name,
      user_email: email,
      user_phone: phone,
      brand_name: brand,
      website_type: websiteType,
      selected_stack: stack || "Other",
      base_price: "₹" + base,
      extra_pages_count: extraPages,
      extra_pages_cost: "₹" + epc,
      extra_pages_detail: extraPagesDetail,
      total_cost: "₹" + totalCost,
      timestamp,
    };

    try {
      setSending(true);
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      setSending(false);
      setMessage("Estimate calculated and emailed successfully.");
    } catch (error) {
      console.error(error);
      setSending(false);
      setMessage(
        "There was an error sending the email. Please check EmailJS credentials."
      );
    }
  }

  return (
    <div>


      
      {/* Hero section */}
      <div
        className="relative w-full md:h-screen h-[380px] overflow-hidden
             flex items-center justify-center px-6
             bg-[url('/hero-bg.png')] bg-cover bg-center bg-no-repeat"
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 "></div>

        {/* --- Background Animated Blobs ---  */}
       <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute w-[500px] h-[500px] bg-blue-200 rounded-full blur-3xl -top-32 -left-32"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ duration: 2, delay: 0.4 }}
          className="absolute w-[450px] h-[450px] bg-purple-200 rounded-full blur-3xl bottom-0 -right-32"
        />

        {/* --- Content Wrapper --- */}
        <div className="relative z-10 max-w-3xl text-center flex flex-col items-center">
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight text-[#000000b2]"
          >
            Smart{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Cost Estimator
            </span>
            <br /> for Your Website Projects
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="mt-4 text-[#99AAB5] max-w-xl text-sm md:text-base"
          >
            Instantly calculate a transparent project cost based on your needs —
            no hidden charges, no confusion — get a smart estimate straight to
            your inbox.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1 }}
            className="mt-6 flex gap-4"
          >
            <button className="px-6 py-3 rounded-xl bg-[#0066FF] text-white font-medium hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl">
              Get Started
            </button>

            <button className="px-6 py-3 rounded-xl border border-gray-400 font-medium hover:bg-[#4A4A4A] transition-all  ">
              Learn More
            </button>
          </motion.div>
        </div>
      </div>

      {/* Cost estimator */}
      <div style={styles.page}>
        <style>{styles.responsive}</style>
        <div className="container" style={styles.container}>
          <div className="grid" style={styles.grid}>
            <form style={styles.form} onSubmit={handleCalculateAndSend}>
              <div>
                <label style={styles.label}>Name</label>
                <input
                  style={styles.input}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label style={styles.label}>Email</label>
                <input
                  style={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label style={styles.label}>Phone Number</label>
                <input
                  style={styles.input}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div>
                <label style={styles.label}>Brand Name</label>
                <input
                  style={styles.input}
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
              </div>

              <div>
                <label style={styles.label}>Website Type</label>
                <select
                  style={styles.input}
                  value={websiteType}
                  onChange={(e) => setWebsiteType(e.target.value)}
                >
                  <option value="">Select website type</option>
                  <option value="Ecommerce">Ecommerce</option>
                  <option value="Landing/Portfolio">
                    Landing Page / Portfolio
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {websiteType === "Ecommerce" && (
                <div>
                  <label style={styles.label}>Select Stack</label>
                  <select
                    style={styles.input}
                    value={stack}
                    onChange={(e) => setStack(e.target.value)}
                  >
                    <option value="">Choose</option>
                    {ecommerceStacks.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {websiteType === "Landing/Portfolio" && (
                <div>
                  <label style={styles.label}>Select Stack</label>
                  <select
                    style={styles.input}
                    value={stack}
                    onChange={(e) => setStack(e.target.value)}
                  >
                    <option value="">Choose</option>
                    {lpStacks.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {websiteType === "Other" && (
                <p style={{ color: "#444" }}>
                  We will contact you with a custom quote.
                </p>
              )}

              {(websiteType === "Ecommerce" ||
                websiteType === "Landing/Portfolio") && (
                <div>
                  <label style={styles.label}>
                    Extra Pages (base includes 5)
                  </label>
                  <input
                    type="number"
                    min="0"
                    style={styles.input}
                    value={extraPages}
                    onChange={(e) => setExtraPages(Number(e.target.value))}
                  />
                </div>
              )}

              <button style={styles.calcBtn} type="submit" disabled={sending}>
                {sending ? "Sending..." : "Calculate & Send Estimate"}
              </button>

              {message && (
                <p
                  style={{
                    color:
                      message.includes("error") || message.includes("Error")
                        ? "crimson"
                        : "#0b8a5f",
                    marginTop: 8,
                  }}
                >
                  {message}
                </p>
              )}
            </form>

            <div className="card" style={styles.card}>
              <h3>Your Estimate</h3>
              <hr />
              <p>Name: {name || "-"}</p>
              <p>Brand: {brand || "-"}</p>
              <p>Website Type: {websiteType || "-"}</p>
              <p>
                Selected Stack:{" "}
                {stack || (websiteType === "Other" ? "Other" : "-")}
              </p>
              <p>Base Price: {basePrice != null ? "₹" + basePrice : "-"}</p>

              {(websiteType === "Ecommerce" ||
                websiteType === "Landing/Portfolio") && (
                <p>
                  Extra Pages: {extraPages} × {extraPageCost} = ₹
                  {extraPages * extraPageCost}
                </p>
              )}

              <hr />
              <h4>
                Total Cost:{" "}
                {total != null
                  ? "₹" + total
                  : websiteType === "Other"
                  ? "We will contact you with your custom quote."
                  : "-"}
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
