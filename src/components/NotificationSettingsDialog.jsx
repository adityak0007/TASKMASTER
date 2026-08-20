import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';

const NotificationSettingsDialog = ({
  isOpen,
  onOpenChange,
  notificationsEnabled,
  setNotificationsEnabled,
  notificationVolume,
  setNotificationVolume,
  testNotificationSound,
  sirenEnabled,
  setSirenEnabled,
  sirenVolume,
  setSirenVolume,
  testSirenSound,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Notification Settings</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Enable Notifications</h4>
              <p className="text-sm text-muted-foreground">
                Receive notifications for task reminders
              </p>
            </div>
            <Switch
              checked={notificationsEnabled}
              onCheckedChange={setNotificationsEnabled}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="notificationVolume">Notification Volume</Label>
              <span className="text-sm">{notificationVolume}%</span>
            </div>
            <Slider
              id="notificationVolume"
              value={[notificationVolume]}
              onValueChange={(value) => setNotificationVolume(value[0])}
              min={0}
              max={100}
              step={1}
              disabled={!notificationsEnabled}
            />
            <Button
              variant="outline"
              size="sm"
              onClick={testNotificationSound}
              disabled={!notificationsEnabled}
              className="mt-2"
            >
              Test Notification Sound
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Enable Siren for High Priority</h4>
              <p className="text-sm text-muted-foreground">
                Play siren sound for high priority task reminders
              </p>
            </div>
            <Switch
              checked={sirenEnabled}
              onCheckedChange={setSirenEnabled}
              disabled={!notificationsEnabled}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="sirenVolume">Siren Volume</Label>
              <span className="text-sm">{sirenVolume}%</span>
            </div>
            <Slider
              id="sirenVolume"
              value={[sirenVolume]}
              onValueChange={(value) => setSirenVolume(value[0])}
              min={0}
              max={100}
              step={1}
              disabled={!notificationsEnabled || !sirenEnabled}
            />
            <Button
              variant="outline"
              size="sm"
              onClick={testSirenSound}
              disabled={!notificationsEnabled || !sirenEnabled}
              className="mt-2"
            >
              Test Siren Sound
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NotificationSettingsDialog;