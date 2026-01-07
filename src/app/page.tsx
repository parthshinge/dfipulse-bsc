import Image from "next/image";
import styles from "./page.module.css";
import Navbar from "@/components/Navbar";
import SwapInterface from "@/components/SwapInterface";

async function getDeFiData() {
  try {
    const [chainsRes, priceRes] = await Promise.all([
      fetch('https://api.llama.fi/v2/chains', { next: { revalidate: 3600 } }),
      fetch('https://coins.llama.fi/prices/current/coingecko:binancecoin', { next: { revalidate: 60 } })
    ]);

    const chains = await chainsRes.json();
    const prices = await priceRes.json();

    const bscData = chains.find((c: any) => c.gecko_id === 'binancecoin');
    const bnbPrice = prices.coins['coingecko:binancecoin']?.price;

    return {
      tvl: bscData?.tvl || 0,
      bnbPrice: bnbPrice || 0,
    };
  } catch (error) {
    console.error('Failed to fetch data', error);
    return { tvl: 6940000000, bnbPrice: 600 }; // Fallback
  }
}

function formatCurrency(value: number) {
  if (value >= 1e9) {
    return `$${(value / 1e9).toFixed(2)}B`;
  } else if (value >= 1e6) {
    return `$${(value / 1e6).toFixed(2)}M`;
  }
  return `$${value.toFixed(2)}`;
}

export default async function Home() {
  const data = await getDeFiData();

  return (
    <main>
      <Navbar />

      <section id="dashboard" className={styles.hero}>
        <div className={styles.glow} />
        <h1 className={styles.heroTitle}>
          Maximize Returns on <br />
          <span className="text-gradient-gold">Binance Smart Chain</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Automated yield aggregation, efficient portfolio management, and gas-optimized swapping.
          The smartest way to grow your BSC assets.
        </p>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-primary">Launch App</button>
          <button className="btn btn-outline">Learn More</button>
        </div>

        <div className={styles.statsGrid}>
          <div className={`${styles.statCard} glass-panel`}>
            <div className={styles.statValue}>{formatCurrency(data.tvl)}</div>
            <div className={styles.statLabel}>Total Value Locked</div>
          </div>
          <div className={`${styles.statCard} glass-panel`}>
            <div className={styles.statValue}>${data.bnbPrice.toFixed(2)}</div>
            <div className={styles.statLabel}>BNB Price</div>
          </div>
          <div className={`${styles.statCard} glass-panel`}>
            <div className={styles.statValue}>24/7</div>
            <div className={styles.statLabel}>Automated Strategies</div>
          </div>
        </div>
      </section>

      <section id="earn" className={`container ${styles.featuresSection}`}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '1rem' }}>
          DeFi Made Simple
        </h2>
        <p style={{ textAlign: 'center', color: '#888', maxWidth: '600px', margin: '0 auto' }}>
          Advanced tools for the modern investor.
        </p>

        <div className={styles.featureGrid}>
          <div className={`glass-panel ${styles.featureCard}`}>
            <div className={styles.featureIcon}>🚀</div>
            <h3 className={styles.featureTitle}>Yield Aggregator</h3>
            <p className={styles.featureDesc}>
              Automatically find the highest yields across BSC. Our smart contracts auto-compound your earnings for maximum APY.
            </p>
          </div>

          <div className={`glass-panel ${styles.featureCard}`}>
            <div className={styles.featureIcon}>📊</div>
            <h3 className={styles.featureTitle}>Portfolio Manager</h3>
            <p className={styles.featureDesc}>
              Track all your assets in one place. Real-time analytics, historical performance, and risk assessment tools.
            </p>
          </div>

          <div className={`glass-panel ${styles.featureCard}`}>
            <div className={styles.featureIcon}>⚡</div>
            <h3 className={styles.featureTitle}>Smart Swaps</h3>
            <p className={styles.featureDesc}>
              Get the best rates with our DEX aggregator. Optimized gas fees ensure you keep more of your profit.
            </p>
          </div>

          <div className={`glass-panel ${styles.featureCard}`}>
            <div className={styles.featureIcon}>💧</div>
            <h3 className={styles.featureTitle}>Fluid Liquidity</h3>
            <p className={styles.featureDesc}>
              Provide liquidity to the most profitable pools with a single click. No complex LP token management.
            </p>
          </div>
        </div>
      </section>

      <section id="swap" className="container" style={{ padding: '4rem 1rem' }}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '1rem' }}>
          Instant Swap
        </h2>
        <p style={{ textAlign: 'center', color: '#888', marginBottom: '3rem' }}>
          Best rates on Binance Smart Chain with zero extra fees.
        </p>
        <SwapInterface />
      </section>

      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        borderTop: '1px solid var(--card-border)',
        marginTop: '2rem',
        color: '#666'
      }}>
        <p>&copy; 2024 DeFiPulse BSC. All rights reserved.</p>
      </footer>
    </main>
  );
}
