
// Audio elements for notifications
let notificationSound = null;
let sirenSound = null;

// Initialize audio elements
export const initAudioElements = () => {
  // Create notification sound
  notificationSound = new Audio('/sounds/notification.mp3');
  notificationSound.volume = 0.5;
  
  // Create siren sound
  sirenSound = new Audio('/sounds/siren-alert.mp3');
  sirenSound.volume = 0.7;
  sirenSound.loop = true;
};

// Play notification sound
export const playNotificationSound = () => {
  if (!notificationSound) {
    initAudioElements();
  }
  
  // Stop and reset the sound before playing
  notificationSound.pause();
  notificationSound.currentTime = 0;
  
  // Play the notification sound
  notificationSound.play().catch(error => {
    console.error('Error playing notification sound:', error);
  });
};

// Play siren sound
export const playSirenSound = (duration = 3000) => {
  if (!sirenSound) {
    initAudioElements();
  }
  
  // Stop and reset the sound before playing
  sirenSound.pause();
  sirenSound.currentTime = 0;
  
  // Play the siren sound
  sirenSound.play().catch(error => {
    console.error('Error playing siren sound:', error);
  });
  
  // Stop the siren after the specified duration
  setTimeout(() => {
    sirenSound.pause();
    sirenSound.currentTime = 0;
  }, duration);
};

// Stop siren sound
export const stopSirenSound = () => {
  if (sirenSound) {
    sirenSound.pause();
    sirenSound.currentTime = 0;
  }
};

// Check for browser notification permission
export const checkNotificationPermission = async () => {
  if (!('Notification' in window)) {
    return false;
  }
  
  if (Notification.permission === 'granted') {
    return true;
  }
  
  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  
  return false;
};

// Show browser notification
export const showBrowserNotification = async (title, options = {}) => {
  const hasPermission = await checkNotificationPermission();
  
  if (hasPermission) {
    const notification = new Notification(title, {
      icon: '/vite.svg',
      ...options
    });
    
    if (options.onClick) {
      notification.onclick = options.onClick;
    }
    
    return notification;
  }
  
  return null;
};

// Show task reminder notification
export const showTaskReminder = async (task) => {
  playNotificationSound();
  
  if (task.priority === 'high') {
    playSirenSound();
  }
  
  return showBrowserNotification(`Reminder: ${task.title}`, {
    body: task.description || 'Task reminder',
    tag: `task-reminder-${task.id}`,
    onClick: () => {
      window.focus();
      stopSirenSound();
    }
  });
};

// Show task due notification
export const showTaskDueNotification = async (task) => {
  playNotificationSound();
  
  return showBrowserNotification(`Task Due: ${task.title}`, {
    body: task.description || 'This task is due now',
    tag: `task-due-${task.id}`,
    onClick: () => {
      window.focus();
    }
  });
};
