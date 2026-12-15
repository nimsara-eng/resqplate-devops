export function getTimeRemainingInfo(expiresAt, nowMs = Date.now()) {
  const target = new Date(expiresAt).getTime();
  const diffMins = Math.max(0, Math.round((target - nowMs) / 60000));

  if (diffMins === 0) {
    return { minutes: 0, label: 'Window closed', urgency: 'expired' };
  }
  if (diffMins <= 30) {
    return { minutes: diffMins, label: `${diffMins}m left`, urgency: 'critical' };
  }
  if (diffMins <= 60) {
    return { minutes: diffMins, label: `${diffMins}m left`, urgency: 'soon' };
  }

  const hrs = Math.floor(diffMins / 60);
  const mins = diffMins % 60;
  return {
    minutes: diffMins,
    label: mins > 0 ? `${hrs}h ${mins}m left` : `${hrs}h left`,
    urgency: 'normal',
  };
}

// "21:30"
export const formatTime = (date) =>
  new Date(date).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

// "21:30 Today" or "21:30 8 Dec"
export function formatDayTime(date) {
  const d = new Date(date);
  const today = new Date().toDateString() === d.toDateString();
  const day = today ? 'Today' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  return `${formatTime(d)} ${day}`;
}
