import React, { useState, useEffect } from 'react';

const LiveStatusBadge = () => {
  const [statusInfo, setStatusInfo] = useState({ status: 'closed', message: 'Checking Status...' });

  const updateStatus = () => {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const time = hour + minute / 60;

    const openTime = 10;  // 10:00 AM
    const closeTime = 23; // 11:00 PM

    if (time >= openTime && time < closeTime) {
      const minutesLeft = Math.round((closeTime - time) * 60);
      if (minutesLeft <= 60) {
        setStatusInfo({
          status: 'closing-soon',
          message: `Closing Soon (${minutesLeft} mins left)`
        });
      } else {
        setStatusInfo({
          status: 'open',
          message: 'Open Now (10 AM - 11 PM)'
        });
      }
    } else {
      setStatusInfo({
        status: 'closed',
        message: 'Closed Now (Opens 10:00 AM)'
      });
    }
  };

  useEffect(() => {
    updateStatus();
    // Update every minute
    const interval = setInterval(updateStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border bg-black/40 backdrop-blur-sm border-white/10 text-xs font-semibold uppercase tracking-wider">
      <span className="relative flex h-2.5 w-2.5">
        {statusInfo.status === 'open' && (
          <>
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </>
        )}
        {statusInfo.status === 'closing-soon' && (
          <>
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
          </>
        )}
        {statusInfo.status === 'closed' && (
          <>
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
          </>
        )}
      </span>
      <span className={
        statusInfo.status === 'open' ? 'text-emerald-400' :
        statusInfo.status === 'closing-soon' ? 'text-amber-400' :
        'text-rose-400'
      }>
        {statusInfo.message}
      </span>
    </div>
  );
};

export default LiveStatusBadge;
