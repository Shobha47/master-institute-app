import React, { useState } from 'react';
import ModalCard from '@/components/common/ModalCard';
import Button from '@/components/ui/button/Button';
import { useCreateNextFollowUp } from '@/hooks/useCreateNextFollowUp';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { useFollowUp } from '@/hooks/useQueryFetchFollow';

interface CreateFollowUpModalProps {
  onClose: () => void;
  followUpId: string ;
  enquiryId: string | null;  // optional usage
  title: string;
}

interface FollowUpData {
  remark: string;
  scheduledAt: string;
}

export default function CreateFollowUpModal({
  onClose,
  followUpId,
  enquiryId,
  title,
}: CreateFollowUpModalProps) {
  const [remark, setRemark] = useState('');
  const { refetch } = useFollowUp(enquiryId);
  const [scheduledAt, setScheduledAt] = useState<string>('');
  const [errors, setErrors] = useState<Partial<FollowUpData>>({});

  const { createnextFollowUp }= useCreateNextFollowUp();

  const handleSubmit = async () => {
    const validationErrors: Partial<FollowUpData> = {};

    if (!remark.trim()) validationErrors.remark = 'Remark is required.';
    if (!scheduledAt) validationErrors.scheduledAt = 'Schedule time is required.';

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const isoScheduledAt = new Date(scheduledAt).toISOString();

      console.log('Creating follow-up for Follow Up ID:', followUpId);
      console.log("get Enquiry Id:", enquiryId);
      console.log('Remark:', remark);
      console.log('Scheduled At (ISO):', isoScheduledAt);

      await createnextFollowUp({enquiryId, followUpId, remark, scheduledAt: isoScheduledAt });

      // Refetch Follow-up Data
      await refetch();

      // Reset form and close modal
      setRemark('');
      setScheduledAt('');
      setErrors({});
      onClose();
    } catch (error) {
      console.error('Failed to create follow-up:', error);
      setErrors({ remark: 'Failed to create follow-up. Please try again.' });
    }
  };

  return (
    <ModalCard title={title} oncloseModal={onClose}>
      <div className="space-y-4">
        <label className="block text-sm text-gray-700 dark:text-gray-300">Remark</label>
        <input
          className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 text-sm dark:bg-gray-900 text-black dark:text-white placeholder:text-gray-500"
          value={remark}
          placeholder='Interview Follow-Up Schedule'
          onChange={(e) => setRemark(e.target.value)}
        />

        <label className="block text-sm text-gray-700 dark:text-gray-300">Schedule At</label>
          <input
            type="datetime-local"
            className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 text-sm dark:bg-gray-900 text-black dark:text-white placeholder:text-gray-500"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
          />
        <div className="flex justify-end gap-3 mt-6">
          <Button size="sm" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button size="sm" variant="primary" onClick={handleSubmit}>
            Save Follow-Up
          </Button>
        </div>
      </div>
    </ModalCard>
  );
}
