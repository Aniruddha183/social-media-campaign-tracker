"use client";

import { useState } from "react";
import { Campaign, NewCampaign } from "@/types";
import { X, Loader2, Save } from "lucide-react";
import { motion } from "framer-motion";
import AlertModal from "@/components/AlertModal";

interface CampaignFormProps {
  initialData?: Campaign | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function CampaignForm({
  initialData,
  onSuccess,
  onCancel,
}: CampaignFormProps) {
  const [formData, setFormData] = useState<NewCampaign>({
    campaign_name: initialData?.campaign_name || "",
    platform: initialData?.platform || "Instagram",
    status: initialData?.status || "Planned",
    budget: initialData?.budget || 0,
    start_date:
      initialData?.start_date || new Date().toISOString().split("T")[0],
    end_date: initialData?.end_date || "",
    notes: initialData?.notes || "",
  });

  const [loading, setLoading] = useState(false);

  // Alert modal state
  const [alertModal, setAlertModal] = useState<{
    isOpen: boolean;
    message: string;
    variant: "success" | "error" | "warning" | "info";
    title?: string;
  }>({ isOpen: false, message: "", variant: "info" });

  const closeAlertModal = () => {
    setAlertModal({ isOpen: false, message: "", variant: "info" });
  };

  const showAlert = (
    message: string,
    variant: "success" | "error" | "warning" | "info" = "error",
    title?: string,
  ) => {
    setAlertModal({ isOpen: true, message, variant, title });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = initialData?.id
        ? `/api/campaigns/${initialData.id}`
        : "/api/campaigns";

      const method = initialData?.id ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to save campaign");

      onSuccess();
    } catch (error) {
      console.error(error);
      showAlert(
        "Error saving campaign. Please try again.",
        "error",
        "Save Failed",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onCancel}
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative w-full max-w-2xl rounded-lg border border-border bg-background p-6 shadow-lg"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">
            {initialData ? "Edit Campaign" : "Create Campaign"}
          </h2>
          <button
            onClick={onCancel}
            className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium leading-none">
                Campaign Name
              </label>
              <input
                type="text"
                name="campaign_name"
                required
                value={formData.campaign_name}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                placeholder="e.g. Summer Sale"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium leading-none">
                Platform
              </label>
              <select
                name="platform"
                value={formData.platform}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="Instagram" className="bg-background">
                  Instagram
                </option>
                <option value="Facebook" className="bg-background">
                  Facebook
                </option>
                <option value="Twitter" className="bg-background">
                  Twitter
                </option>
                <option value="LinkedIn" className="bg-background">
                  LinkedIn
                </option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium leading-none">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="Planned" className="bg-background">
                  Planned
                </option>
                <option value="Active" className="bg-background">
                  Active
                </option>
                <option value="Completed" className="bg-background">
                  Completed
                </option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium leading-none">
                Budget ($)
              </label>
              <input
                type="number"
                name="budget"
                required
                min="0"
                value={formData.budget}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium leading-none">
                Start Date
              </label>
              <input
                type="date"
                name="start_date"
                required
                value={formData.start_date}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium leading-none">
                End Date
              </label>
              <input
                type="date"
                name="end_date"
                required
                value={formData.end_date}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium leading-none">
              Notes
            </label>
            <textarea
              name="notes"
              rows={3}
              value={formData.notes || ""}
              onChange={handleChange}
              className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              placeholder="Campaign strategy and details..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              {initialData ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </motion.div>

      {/* Custom Alert Modal */}
      <AlertModal
        isOpen={alertModal.isOpen}
        title={alertModal.title}
        message={alertModal.message}
        variant={alertModal.variant}
        onClose={closeAlertModal}
      />
    </div>
  );
}
