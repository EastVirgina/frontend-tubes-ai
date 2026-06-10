import { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    annual_income: '',
    total_outstanding_debt: '',
    loan_application_amount: '',
    credit_score: ''
  });
  const [hasil, setHasil] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = "https://eastafir-api-uas-ai.hf.space/predict";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setHasil(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error("Server mengalami masalah internal");

      const data = await response.json();
      setHasil(data.predict || data.prediksi);
    } catch (error) {
      console.error("Error:", error);
      alert("Gagal memproses prediksi. Pastikan server API sedang aktif.");
    } finally {
      setLoading(false);
    }
  };

  const inputFields = [
    { label: "Annual Income", name: "annual_income", placeholder: "50000", unit: "$" },
    { label: "Total Outstanding Debt", name: "total_outstanding_debt", placeholder: "15000", unit: "$" },
    { label: "Loan Application Amount", name: "loan_application_amount", placeholder: "20000", unit: "$" },
    { label: "Credit Score", name: "credit_score", placeholder: "650", unit: "300–850" },
  ];

  const isApproved = hasil && hasil.toLowerCase().includes("disetujui");
  const isRejected = hasil && !isApproved;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
      style={{
        backgroundColor: '#fafafa',
        fontFamily: "'Geist', 'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Wordmark */}
      <div className="mb-10 text-center">
        <span
          style={{
            fontFamily: "'Geist Mono', 'ui-monospace', 'SFMono-Regular', monospace",
            fontSize: '11px',
            fontWeight: 400,
            letterSpacing: '0.08em',
            color: '#888888',
            textTransform: 'uppercase',
          }}
        >
          UAS Big Data &amp; Artificial Intelligence
        </span>
      </div>

      {/* Main Card */}
      <div
        className="w-full"
        style={{
          maxWidth: '440px',
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          border: '1px solid #ebebeb',
          boxShadow:
            '0px 2px 2px rgba(0,0,0,0.04), 0px 8px 16px -4px rgba(0,0,0,0.06), inset 0 0 0 1px rgba(0,0,0,0.04)',
          padding: '32px',
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <h1
            style={{
              fontSize: '24px',
              fontWeight: 600,
              lineHeight: '32px',
              letterSpacing: '-0.96px',
              color: '#171717',
              margin: 0,
            }}
          >
            Credit risk analyzer.
          </h1>
          <p
            style={{
              marginTop: '6px',
              fontSize: '14px',
              fontWeight: 400,
              lineHeight: '20px',
              letterSpacing: '-0.28px',
              color: '#4d4d4d',
            }}
          >
            Input data keuangan untuk mendapat prediksi kelayakan kredit.
          </p>
        </div>

        {/* Model Metrics */}
        <div
          style={{
            backgroundColor: '#fafafa',
            border: '1px solid #ebebeb',
            borderRadius: '8px',
            padding: '12px 16px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontFamily: "'Geist Mono', 'ui-monospace', monospace",
              fontSize: '11px',
              fontWeight: 400,
              color: '#888888',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            Supervised Learning
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                display: 'inline-block',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#0070f3',
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "'Geist Mono', 'ui-monospace', monospace",
                fontSize: '12px',
                fontWeight: 400,
                color: '#171717',
              }}
            >
              94.2% accuracy
            </span>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', backgroundColor: '#ebebeb', marginBottom: '24px' }} />

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
            {inputFields.map((field) => (
              <div key={field.name}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: '6px',
                  }}
                >
                  <label
                    htmlFor={field.name}
                    style={{
                      fontSize: '13px',
                      fontWeight: 500,
                      lineHeight: '20px',
                      color: '#171717',
                    }}
                  >
                    {field.label}
                  </label>
                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: '11px',
                      color: '#888888',
                    }}
                  >
                    {field.unit}
                  </span>
                </div>
                <input
                  id={field.name}
                  type="number"
                  name={field.name}
                  required
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  style={{
                    display: 'block',
                    width: '100%',
                    height: '40px',
                    padding: '0 12px',
                    fontSize: '14px',
                    fontWeight: 400,
                    lineHeight: '20px',
                    letterSpacing: '-0.28px',
                    color: '#171717',
                    backgroundColor: '#ffffff',
                    border: '1px solid #ebebeb',
                    borderRadius: '6px',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.15s, box-shadow 0.15s',
                    fontFamily: "'Geist', 'Inter', system-ui, sans-serif",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#a1a1a1';
                    e.target.style.boxShadow = '0 0 0 3px rgba(0,0,0,0.06)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#ebebeb';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: '40px',
              padding: '0 16px',
              fontSize: '14px',
              fontWeight: 500,
              lineHeight: '20px',
              color: loading ? '#888888' : '#ffffff',
              backgroundColor: loading ? '#f5f5f5' : '#171717',
              border: '1px solid transparent',
              borderRadius: '100px',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.15s, color 0.15s',
              fontFamily: "'Geist', 'Inter', system-ui, sans-serif",
              letterSpacing: '-0.28px',
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.backgroundColor = '#333333';
            }}
            onMouseLeave={(e) => {
              if (!loading) e.currentTarget.style.backgroundColor = '#171717';
            }}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  style={{ animation: 'spin 0.8s linear infinite' }}
                >
                  <circle cx="7" cy="7" r="6" stroke="#888888" strokeWidth="1.5" strokeDasharray="20 18" />
                </svg>
                Memproses analisis...
              </span>
            ) : (
              'Analisis risiko kredit'
            )}
          </button>
        </form>

        {/* Result */}
        {hasil && (
          <div
            style={{
              marginTop: '20px',
              padding: '16px',
              borderRadius: '8px',
              backgroundColor: isApproved ? '#f0fdf4' : '#fef2f2',
              border: `1px solid ${isApproved ? '#bbf7d0' : '#fecaca'}`,
            }}
          >
            <div
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: '11px',
                color: isApproved ? '#16a34a' : '#dc2626',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '6px',
              }}
            >
              Hasil analisis kelayakan
            </div>
            <p
              style={{
                fontSize: '20px',
                fontWeight: 600,
                lineHeight: '28px',
                letterSpacing: '-0.6px',
                color: isApproved ? '#15803d' : '#b91c1c',
                margin: 0,
              }}
            >
              {hasil}
            </p>
          </div>
        )}
      </div>

      {/* Footer caption */}
      <p
        style={{
          marginTop: '24px',
          fontFamily: "'Geist Mono', monospace",
          fontSize: '11px',
          color: '#888888',
          letterSpacing: '0.02em',
        }}
      >
        Powered by Supervised Learning model · Telkom University
      </p>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type=number] { -moz-appearance: textfield; }
      `}</style>
    </div>
  );
}

export default App;
