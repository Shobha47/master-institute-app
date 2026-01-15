import React, { useState } from 'react';
import ModalCard from '@/components/common/ModalCard';
import Button from '@/components/ui/button/Button';
import { useCreateCompleteFollowUp } from '@/hooks/useCompleteFollowUp';

interface CreateFollowUpModalProps {
  onClose: () => void;
  followUpId: string ;
  title: string;
  enquiryId: string | null;  // optional usage
}

interface FollowUpData {
  remark: string;
  scheduledAt: string;
}

export default function CompleteFollowUpModal({
  onClose,
  followUpId,
  title,
  enquiryId
}: CreateFollowUpModalProps) {
  const [remark, setRemark] = useState('');
     const [scheduledAt, setScheduledAt] = useState<string>('');
      const [errors, setErrors] = useState<Partial<FollowUpData>>({});
      const { createCompleteFollowUp } = useCreateCompleteFollowUp(); // Destructure the function

     console.log('Creating follow-up for Enquiry ID:', enquiryId);
   
    //  const handleSubmit = () => {
    //     if (!remark) {
    //    alert("Both schedule time and remark are required.");
    //    return;
    //  }
   
    //    console.log('remark:', remark);
   
    //  console.log('Creating follow-up for Enquiry ID:', followUpId);
    //  console.log('Remark:', remark);
    //  console.log('Save clicked, closing modal...');
   
    //    // 🔁 Call your API mutation here
   
    //    onClose(); // Close after creation
    //  };

      const handleSubmit = async () => {

    try {
      

      console.log('Creating follow-up for Follow Up ID:', followUpId);
      console.log("get Enquiry Id:", enquiryId);
      console.log('Remark:', remark);
  
      await createCompleteFollowUp({enquiryId, followUpId, remark});

      // Reset form and close modal
      setRemark('');

      setErrors({});
      onClose();
    } catch (error) {
      console.error('Failed to create follow-up:', error);
      setErrors({ remark: 'Failed to create follow-up. Please try again.' });
    }
  };
  
    console.log('Creating follow-up for FollowUp ID:', followUpId);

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
