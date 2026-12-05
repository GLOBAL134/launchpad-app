"use client";

import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ApplicationStage } from "@/types";
import { useApp } from "@/context/AppContext";
import { Sparkles } from "lucide-react";

export default function AddJobModal() {
  const { isAddJobModalOpen, setIsAddJobModalOpen, addApplication, activeJobDesc, activeResumeText } = useApp();

  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("San Francisco, CA / Remote");
  const [stage, setStage] = useState<ApplicationStage>("wishlist");
  const [jobDescription, setJobDescription] = useState("");
  const [notes, setNotes] = useState("");

  const handlePrefillFromScanner = () => {
    if (!activeJobDesc) return;
    const companyMatch = activeJobDesc.match(/(?:company|employer)[:\s]+([^\n,]+)/i);
    const posMatch = activeJobDesc.match(/(?:role|position|job title)[:\s]+([^\n,]+)/i);
    const firstLine = activeJobDesc.trim().split("\n")[0] || "";

    const guessedPos = posMatch ? posMatch[1].trim() : firstLine.slice(0, 45);
    const guessedComp = companyMatch ? companyMatch[1].trim() : "Company";

    if (guessedComp) setCompany(guessedComp);
    if (guessedPos) setPosition(guessedPos);
    setJobDescription(activeJobDesc);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !position.trim()) return;

    addApplication({
      company: company.trim(),
      position: position.trim(),
      salary: salary.trim(),
      location: location.trim(),
      stage,
      job_description: jobDescription.trim(),
      notes: notes.trim(),
      resume_version: activeResumeText || undefined,
    });

    setIsAddJobModalOpen(false);
    setCompany("");
    setPosition("");
    setSalary("");
    setLocation("San Francisco, CA / Remote");
    setStage("wishlist");
    setJobDescription("");
    setNotes("");
  };

  return (
    <Dialog open={isAddJobModalOpen} onOpenChange={setIsAddJobModalOpen}>
      <DialogContent className="w-[calc(100vw-20px)] sm:max-w-lg max-h-[92vh] overflow-y-auto p-4 sm:p-6 bg-card border-border text-foreground">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <span>💼</span> New Job Application
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3.5 py-4 text-xs">
            {activeJobDesc && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handlePrefillFromScanner}
                className="w-full text-xs bg-primary/10 border-primary/30 text-primary hover:bg-primary/20 cursor-pointer font-medium"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                Autofill from the active job in the ATS scanner
              </Button>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="add-comp" className="text-xs">Company *</Label>
                <Input
                  id="add-comp"
                  placeholder="Google, Stripe, Amazon, JPMorgan Chase"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                  className="mt-1 text-xs"
                />
              </div>

              <div>
                <Label htmlFor="add-pos" className="text-xs">Role / Position *</Label>
                <Input
                  id="add-pos"
                  placeholder="Senior Frontend Developer"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  required
                  className="mt-1 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <Label htmlFor="add-sal" className="text-xs">Expected Salary</Label>
                <Input
                  id="add-sal"
                  placeholder="$120,000 — $180,000"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  className="mt-1 text-xs"
                />
              </div>

              <div>
                <Label htmlFor="add-loc" className="text-xs">Location / Work Mode</Label>
                <Input
                  id="add-loc"
                  placeholder="San Francisco, CA / Remote"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1 text-xs"
                />
              </div>

              <div>
                <Label htmlFor="add-stg" className="text-xs">Stage</Label>
                <Select value={stage} onValueChange={(val) => val && setStage(val as ApplicationStage)}>
                  <SelectTrigger id="add-stg" className="mt-1 text-xs">
                    <SelectValue placeholder="Select a stage" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="wishlist">📌 Wishlist</SelectItem>
                    <SelectItem value="applied">📨 Applied</SelectItem>
                    <SelectItem value="screening">🔍 Screening</SelectItem>
                    <SelectItem value="interviewing">📞 Interviewing</SelectItem>
                    <SelectItem value="offer">🎉 Offer</SelectItem>
                    <SelectItem value="rejected">❌ Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="add-desc" className="text-xs">Job Description</Label>
              <Textarea
                id="add-desc"
                placeholder="Stack, responsibilities, experience requirements (for a quick ATS scan)..."
                rows={3}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="mt-1 text-xs"
              />
            </div>

            <div>
              <Label htmlFor="add-notes" className="text-xs">Notes / Recruiter Contact</Label>
              <Input
                id="add-notes"
                placeholder="Applied via LinkedIn, recruiter contact on Telegram..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1 text-xs"
              />
            </div>
          </div>

          <DialogFooter className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsAddJobModalOpen(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              className="bg-primary text-primary-foreground text-xs font-semibold"
            >
              Save to Pipeline
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
