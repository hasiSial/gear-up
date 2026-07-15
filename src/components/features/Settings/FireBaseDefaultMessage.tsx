'use client';
import React, { useEffect, useState } from 'react';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Trash2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { deleteFireBaseDefaultMessage, getFireBaseDefaultMessage, saveFireBaseDefaultMessage } from '@/Hooks/firebaseClassService';

const FireBaseDefaultMessage = () => {
  const [defaultMsg, setDefaultMsg] = useState('');
  const [newMsg, setNewMsg] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchMessage = async () => {
    const msg = await getFireBaseDefaultMessage();
    setDefaultMsg(msg);
  };

  useEffect(() => {
    fetchMessage();
  }, []);

  const handleSave = async () => {
    if (!newMsg.trim()) return alert('Message cannot be empty.');
    setLoading(true);
    await saveFireBaseDefaultMessage(newMsg.trim());
    setLoading(false);
    setIsEditing(false);
    fetchMessage();
  };

  const handleDelete = async () => {
    if (!confirm('Delete default message?')) return;
    await deleteFireBaseDefaultMessage();
    setDefaultMsg('');
  };

  return (
    <Card className="bg-text-950 p-4 border border-text-500">
      <CardHeader className="p-0 flex flex-row gap-2 items-center">
        <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
          <Icon icon="/icons/chat.svg" className="text-primary" stroke />
        </span>
        <CardTitle className="text-cardHeading">Set Default Message</CardTitle>
      </CardHeader>

      <CardContent className="mt-6 space-y-4 p-0">
        {!isEditing ? (
          <>
            <p className="text-base text-gray-300">{defaultMsg ? defaultMsg : 'No default message set yet.'}</p>
            <div className="flex gap-2">
              <Button
                onClick={() => {
                  setIsEditing(true);
                  setNewMsg(defaultMsg);
                }}
                className={`${
                  defaultMsg ? ' w-1/2' : ' w-full'
                } bg-primary-800/15 hover:bg-primary-800/10 h-[54px] text-center font-medium text-base text-primary-800 rounded-full`}
              >
                {defaultMsg ? 'Edit Default Message' : 'Add Default Message'}
              </Button>

              {defaultMsg && (
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  className="bg-error-500/15 hover:bg-error-800/15 text-error-700 text-base font-medium rounded-full w-1/2 h-[54px] px-5 py-5"
                >
                  Delete
                </Button>
              )}
            </div>
          </>
        ) : (
          <>
            <Textarea
              rows={4}
              className="w-full rounded-[12px] border border-text-500"
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              placeholder="Enter your default message..."
            />
            <div className="flex gap-2">
              <Button
                onClick={handleSave}
                disabled={loading}
                className="w-1/2 bg-primary-800/15 hover:bg-primary-800/10 h-[54px] text-center font-medium text-base text-primary-800 rounded-full"
              >
                {loading ? 'Saving...' : 'Save Message'}
              </Button>
              <Button
                onClick={() => setIsEditing(false)}
                className="bg-error-500/15 hover:bg-error-800/15 text-error-700 text-base font-medium rounded-full w-1/2 h-[54px] px-5 py-5"
              >
                Cancel
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default FireBaseDefaultMessage;
