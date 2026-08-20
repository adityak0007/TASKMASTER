import React, { useEffect, useState } from 'react';
import { Toaster } from '@/components/ui/toaster';
import TaskDashboard from '@/components/TaskDashboard';
import { initAudioElements } from '@/lib/notification-service';

class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('TaskMaster crashed:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 text-center">
          <div>
            <h1 className="text-xl font-semibold mb-2">Something went wrong</h1>
            <p className="text-muted-foreground mb-4">
              TaskMaster hit an unexpected error. Try reloading the page.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-md bg-primary text-primary-foreground"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [isReady, setIsReady] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    // Initialize audio elements when the app loads
    initAudioElements();

    // Set page title and meta description for better SEO/sharing
    document.title = 'TaskMaster - Task Management App';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Manage your tasks efficiently with reminders and notifications.'
      );
    }

    // Request notification permission on app load
    if (
      'Notification' in window &&
      Notification.permission !== 'granted' &&
      Notification.permission !== 'denied'
    ) {
      Notification.requestPermission();
    }

    setIsReady(true);
  }, []);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading TaskMaster…</div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      
        <a href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-background border rounded px-3 py-1 z-50"
      >
        Skip to content
      </a>

      <div className="min-h-screen bg-gradient-to-br from-background to-background/80">
        {!isOnline && (
          <div className="bg-yellow-500/90 text-black text-sm text-center py-1">
            You're offline — changes will sync once you're back online.
          </div>
        )}

        <main id="main-content">
          <TaskDashboard />
        </main>

        <Toaster />

        <footer className="py-6 border-t mt-12">
          <div className="container mx-auto text-center text-sm text-muted-foreground">
            <p>TaskMaster - Manage your tasks efficiently with notifications and reminders</p>
            <p className="mt-1">© {new Date().getFullYear()} TaskMaster. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}

export default App;