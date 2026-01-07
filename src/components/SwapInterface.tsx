"use client";

import React, { useState } from 'react';

export default function SwapInterface() {
    const [fromAmount, setFromAmount] = useState('');
    const [toAmount, setToAmount] = useState('');
    const [isSwapping, setIsSwapping] = useState(false);

    // Mock exchange rate: 1 BNB = 600 USDT
    const EXCHANGE_RATE = 600;

    const handleFromChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setFromAmount(val);
        if (!isNaN(Number(val)) && val !== '') {
            setToAmount((Number(val) * EXCHANGE_RATE).toFixed(2));
        } else {
            setToAmount('');
        }
    };

    const handleSwap = () => {
        if (!fromAmount) return;
        setIsSwapping(true);
        setTimeout(() => {
            setIsSwapping(false);
            alert(`Successfully swapped ${fromAmount} BNB for ${toAmount} USDT!`);
            setFromAmount('');
            setToAmount('');
        }, 2000);
    };

    return (
        <div className="glass-panel" style={{
            maxWidth: '480px',
            margin: '0 auto',
            padding: '2rem',
            borderRadius: '24px'
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '1.5rem',
                alignItems: 'center'
            }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Swap</h3>
                <span style={{ color: '#888', fontSize: '0.9rem' }}>Slippage: 0.5%</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {/* From Token */}
                <div style={{
                    background: 'rgba(0,0,0,0.3)',
                    padding: '1rem',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.05)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ color: '#888', fontSize: '0.9rem' }}>From</span>
                        <span style={{ color: '#888', fontSize: '0.9rem' }}>Balance: 2.45 BNB</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <input
                            type="text"
                            placeholder="0.0"
                            value={fromAmount}
                            onChange={handleFromChange}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#fff',
                                fontSize: '1.5rem',
                                fontWeight: 600,
                                width: '100%',
                                outline: 'none'
                            }}
                        />
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: 'rgba(255,255,255,0.1)',
                            padding: '0.5rem 1rem',
                            borderRadius: '20px',
                            cursor: 'pointer'
                        }}>
                            <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#F3BA2F' }} />
                            <span style={{ fontWeight: 600 }}>BNB</span>
                        </div>
                    </div>
                </div>

                {/* Arrow Divider */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    margin: '-12px 0',
                    zIndex: 10
                }}>
                    <div style={{
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--primary)',
                        backdropFilter: 'blur(10px)'
                    }}>
                        ↓
                    </div>
                </div>

                {/* To Token */}
                <div style={{
                    background: 'rgba(0,0,0,0.3)',
                    padding: '1rem',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.05)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ color: '#888', fontSize: '0.9rem' }}>To</span>
                        <span style={{ color: '#888', fontSize: '0.9rem' }}>Balance: 0.00 USDT</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <input
                            type="text"
                            placeholder="0.0"
                            value={toAmount}
                            readOnly
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#fff',
                                fontSize: '1.5rem',
                                fontWeight: 600,
                                width: '100%',
                                outline: 'none'
                            }}
                        />
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: 'rgba(255,255,255,0.1)',
                            padding: '0.5rem 1rem',
                            borderRadius: '20px',
                            cursor: 'pointer'
                        }}>
                            <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#26A17B' }} />
                            <span style={{ fontWeight: 600 }}>USDT</span>
                        </div>
                    </div>
                </div>

                <button
                    className="btn btn-primary"
                    onClick={handleSwap}
                    disabled={!fromAmount || isSwapping}
                    style={{
                        marginTop: '1rem',
                        width: '100%',
                        opacity: !fromAmount ? 0.6 : 1,
                        cursor: !fromAmount ? 'not-allowed' : 'pointer'
                    }}
                >
                    {isSwapping ? 'Swapping...' : 'Swap Tokens'}
                </button>
            </div>
        </div>
    );
}
