"use client";

import { useEffect, useState } from "react";
import { Campaign } from "@/types";
import CampaignForm from "@/components/CampaignForm";
import ConfirmModal from "@/components/ConfirmModal";
import AlertModal from "@/components/AlertModal";
import {
  Loader2,
  Plus,
  Pencil,
  Trash2,
  Calendar,
  DollarSign,
  Archive,
} from "lucide-react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);

  // Modal states
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    campaignId: string | null;
  }>({ isOpen: false, campaignId: null });

  const [alertModal, setAlertModal] = useState<{
    isOpen: boolean;
    message: string;
    variant: "success" | "error" | "warning" | "info";
    title?: string;
  }>({ isOpen: false, message: "", variant: "info" });

  const fetchCampaigns = async () => {
    try {
      const res = await fetch("/api/campaigns");
      if (res.ok) {
        const data = await res.json();
        setCampaigns(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const openDeleteConfirm = (id: string) => {
    setConfirmModal({ isOpen: true, campaignId: id });
  };

  const closeConfirmModal = () => {
    setConfirmModal({ isOpen: false, campaignId: null });
  };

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

  const handleDeleteConfirm = async () => {
    const id = confirmModal.campaignId;
    if (!id) return;

    closeConfirmModal();

    // Optimistic UI Update
    const previousCampaigns = [...campaigns];
    setCampaigns((prev) => prev.filter((c) => c.id !== id));

    try {
      const res = await fetch(`/api/campaigns/${id}`, { method: "DELETE" });
      if (!res.ok) {
        // Revert if failed
        setCampaigns(previousCampaigns);
        showAlert(
          "Failed to delete campaign. Please try again.",
          "error",
          "Delete Failed",
        );
      }
    } catch (e) {
      console.error(e);
      setCampaigns(previousCampaigns);
      showAlert(
        "Failed to delete campaign. Please try again.",
        "error",
        "Delete Failed",
      );
    }
  };

  const handleEdit = (campaign: Campaign) => {
    setEditingCampaign(campaign);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingCampaign(null);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingCampaign(null);
  };

  const handleSuccess = () => {
    closeForm();
    fetchCampaigns();
  };

  if (loading) {
    return (
      <div className="flex h-[50vh] w-full items-center justify-center text-muted-foreground">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Campaigns</h1>
          <p className="text-muted-foreground">
            Manage and track your social media campaigns.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddNew}
          className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Campaign
        </motion.button>
      </motion.div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {campaigns.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="col-span-full flex flex-col items-center justify-center py-20 text-center rounded-xl border border-dashed border-border p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Archive className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">No campaigns yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Create your first campaign to get started.
              </p>
              <button
                onClick={handleAddNew}
                className="mt-4 inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground"
              >
                Create Campaign
              </button>
            </motion.div>
          ) : (
            campaigns.map((campaign) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                key={campaign.id}
                className="group relative flex flex-col justify-between rounded-xl border border-border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold
                    ${
                      campaign.status === "Active"
                        ? "border-transparent bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : campaign.status === "Completed"
                          ? "border-transparent bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          : "border-transparent bg-zinc-500/10 text-zinc-600 dark:text-zinc-400"
                    }`}
                    >
                      {campaign.status}
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(campaign)}
                        className="rounded-sm p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => openDeleteConfirm(campaign.id)}
                        className="rounded-sm p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-semibold leading-none tracking-tight">
                    {campaign.campaign_name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    {campaign.platform}
                  </p>

                  <div className="mt-6 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">
                        ${campaign.budget.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {format(new Date(campaign.start_date), "MMM d")} -{" "}
                        {format(new Date(campaign.end_date), "MMM d, yyyy")}
                      </span>
                    </div>
                  </div>
                </div>

                {campaign.notes && (
                  <div className="border-t border-border px-6 py-4 bg-muted/50 rounded-b-xl">
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {campaign.notes}
                    </p>
                  </div>
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {isFormOpen && (
          <CampaignForm
            initialData={editingCampaign}
            onSuccess={handleSuccess}
            onCancel={closeForm}
          />
        )}
      </AnimatePresence>

      {/* Custom Confirm Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Delete Campaign"
        message="Are you sure you want to delete this campaign? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        onConfirm={handleDeleteConfirm}
        onCancel={closeConfirmModal}
      />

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
