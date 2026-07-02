function getNotificationType(notification) {
  return notification.Type || notification.type || notification.notificationType;
}

function getNotificationTime(notification) {
  const timeSource = notification.Timestamp || notification.timestamp || notification.createdAt || notification.date || 0;
  return new Date(timeSource).getTime();
}

export function getPriorityScore(type) {
  switch (type?.toLowerCase()) {
    case "placement":
      return 3;
    case "result":
      return 2;
    case "event":
      return 1;
    default:
      return 0;
  }
}

export function sortNotifications(notifications) {
  if (!Array.isArray(notifications)) return [];

  return [...notifications].sort((first, second) => {
    const scoreDiff = getPriorityScore(getNotificationType(second)) - getPriorityScore(getNotificationType(first));
    if (scoreDiff !== 0) {
      return scoreDiff;
    }

    return getNotificationTime(second) - getNotificationTime(first);
  });
}
