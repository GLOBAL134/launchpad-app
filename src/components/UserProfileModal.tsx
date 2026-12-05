"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, Briefcase, Download, Upload, ShieldCheck, Trash2, Scale } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function UserProfileModal() {
  const {
    userProfile,
    updateUserProfile,
    isProfileModalOpen,
    setIsProfileModalOpen,
    exportBackupData,
    importBackupData,
    showToast,
  } = useApp();

  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);
  const [title, setTitle] = useState(userProfile.title);
  const backupFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setName(userProfile.name);
    setEmail(userProfile.email);
    setPhone(userProfile.phone);
    setTitle(userProfile.title);
  }, [userProfile, isProfileModalOpen]);

  const handleBackupFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        importBackupData(content);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: name.trim() || "Alex Morgan",
      email: email.trim() || "alex.morgan@company.com",
      phone: phone.trim() || "+1 (415) 555-0142",
      title: title.trim() || "Specialist / Manager",
    });
    setIsProfileModalOpen(false);
  };

  const handleWipeAllData = () => {
    const confirmed = window.confirm(
      "WARNING: Are you sure you want to delete ALL data?\n\nThis will permanently delete your resume, profile, Kanban cards, and application history from this device's browser local storage."
    );
    if (!confirmed) return;

    if (typeof window !== "undefined") {
      try {
        localStorage.clear();
        sessionStorage.clear();
      } catch (err) {
        console.error("Wipe error:", err);
      }
      setIsProfileModalOpen(false);
      showToast("✓ All personal data, resumes, and applications deleted from this device");
      setTimeout(() => {
        window.location.href = "/";
      }, 500);
    }
  };

  return (
    <Dialog open={isProfileModalOpen} onOpenChange={setIsProfileModalOpen}>
      <DialogContent className="w-[calc(100vw-20px)] sm:max-w-md max-h-[92vh] overflow-y-auto p-4 sm:p-6 bg-card border-border text-foreground">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              <span>Job seeker profile</span>
            </DialogTitle>
          </DialogHeader>

          <p className="text-xs text-muted-foreground mt-1 mb-4">
            Enter your real details. They will be automatically used in greetings, cover letter signatures, and follow-up templates.
          </p>

          <div className="space-y-3.5 text-xs">
            <div>
              <Label htmlFor="prof-name" className="text-xs flex items-center gap-1.5 mb-1 text-foreground">
                <User className="w-3.5 h-3.5 text-primary" />
                <span>First and last name *</span>
              </Label>
              <Input
                id="prof-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="For example: John Smith"
                required
                className="text-xs"
              />
            </div>

            <div>
              <Label htmlFor="prof-title" className="text-xs flex items-center gap-1.5 mb-1 text-foreground">
                <Briefcase className="w-3.5 h-3.5 text-primary" />
                <span>Target role / Specialization</span>
              </Label>
              <Input
                id="prof-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="For example: Senior Frontend Developer"
                className="text-xs"
              />
            </div>

            <div>
              <Label htmlFor="prof-email" className="text-xs flex items-center gap-1.5 mb-1 text-foreground">
                <Mail className="w-3.5 h-3.5 text-primary" />
                <span>Email *</span>
              </Label>
              <Input
                id="prof-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                required
                className="text-xs"
              />
            </div>

            <div>
              <Label htmlFor="prof-phone" className="text-xs flex items-center gap-1.5 mb-1 text-foreground">
                <Phone className="w-3.5 h-3.5 text-primary" />
                <span>Phone / Messenger</span>
              </Label>
              <Input
                id="prof-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="text-xs"
              />
            </div>

            {/* Backup & Restore Data (Module 6) */}
            <div className="pt-4 border-t border-border/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Backup and data safety
                </span>
                <span className="text-xs text-muted-foreground">JSON v2026</span>
              </div>
              <p className="text-xs text-muted-foreground leading-tight">
                All your resumes, jobs, and cards are stored locally in your browser. Download a backup file to move them to another device:
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={exportBackupData}
                  className="text-xs h-8 cursor-pointer flex items-center justify-center gap-1 border-border/80 hover:bg-primary/10"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  <span>Export (Backup)</span>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => backupFileInputRef.current?.click()}
                  className="text-xs h-8 cursor-pointer flex items-center justify-center gap-1 border-border/80 hover:bg-emerald-500/10"
                >
                  <Upload className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Import JSON</span>
                </Button>

                <input
                  type="file"
                  ref={backupFileInputRef}
                  onChange={handleBackupFileChange}
                  accept=".json,application/json"
                  className="hidden"
                />
              </div>
            </div>

            {/* Legal Notice & Full Data Wipe */}
            <div className="pt-4 border-t border-border/80 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-primary" />
                  <span>Data protection</span>
                </span>
                <div className="flex items-center gap-2 text-xs">
                  <Link href="/privacy" target="_blank" className="text-primary underline hover:text-primary/80">
                    Privacy
                  </Link>
                  <span className="text-muted-foreground">•</span>
                  <Link href="/terms" target="_blank" className="text-primary underline hover:text-primary/80">
                    Terms
                  </Link>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-tight">
                Local-First architecture: all data is stored only in your browser. You can delete all records in one click (right to erasure):
              </p>

              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={handleWipeAllData}
                className="w-full text-xs h-8 cursor-pointer bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                <span>🗑 Delete all my data from this device</span>
              </Button>
            </div>
          </div>

          <DialogFooter className="mt-6 flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsProfileModalOpen(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              className="bg-primary text-primary-foreground text-xs font-semibold"
            >
              Save profile
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
