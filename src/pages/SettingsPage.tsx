import { motion } from 'framer-motion';
import { User, Bell, CreditCard, Palette } from 'lucide-react';

export default function SettingsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-2xl">
      <div>
        <h1 className="heading-display text-2xl">SYSTEM SETTINGS</h1>
        <p className="text-sm text-muted-foreground">Configuration panel</p>
      </div>

      {/* Account */}
      <div className="glass-surface p-6">
        <div className="flex items-center gap-2 mb-4">
          <User className="h-4 w-4 text-primary" />
          <h2 className="heading-display text-xs">ACCOUNT</h2>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-wider">Hunter Name</label>
            <input defaultValue="HUNTER" className="w-full mt-1 bg-secondary border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-wider">Email</label>
            <input defaultValue="hunter@ascend.io" className="w-full mt-1 bg-secondary border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary" />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-surface p-6">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="h-4 w-4 text-primary" />
          <h2 className="heading-display text-xs">NOTIFICATIONS</h2>
        </div>
        <div className="space-y-3">
          {['Daily reminders', 'Streak warnings', 'Level up alerts', 'Community updates'].map(item => (
            <label key={item} className="flex items-center justify-between">
              <span className="text-sm">{item}</span>
              <div className="h-5 w-10 bg-primary/30 relative cursor-pointer">
                <div className="absolute right-0.5 top-0.5 h-4 w-4 bg-primary" />
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div className="glass-surface p-6">
        <div className="flex items-center gap-2 mb-4">
          <Palette className="h-4 w-4 text-primary" />
          <h2 className="heading-display text-xs">APPEARANCE</h2>
        </div>
        <div className="flex gap-3">
          <div className="flex-1 p-3 border border-primary bg-primary/10 text-center text-xs uppercase tracking-wider cursor-pointer">Dark</div>
          <div className="flex-1 p-3 border border-border text-center text-xs uppercase tracking-wider text-muted-foreground cursor-pointer">Light</div>
        </div>
      </div>

      {/* Subscription */}
      <div className="glass-surface p-6">
        <div className="flex items-center gap-2 mb-4">
          <CreditCard className="h-4 w-4 text-primary" />
          <h2 className="heading-display text-xs">SUBSCRIPTION</h2>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Pro Hunter</p>
            <p className="text-xs text-muted-foreground">Unlimited missions & AI coaching</p>
          </div>
          <span className="text-xs text-accent border border-accent/30 px-2 py-1">ACTIVE</span>
        </div>
      </div>
    </motion.div>
  );
}
