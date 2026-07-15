import { convertFireBasePayload, db, storage } from '@/firebase/firebase';
import type { FireBaseChatGroupModal } from '@/firebase/Types';
import { FirebaseChatCategory, FirebaseChatType, FirebaseContentType } from '@/Utils/Constants';
import {
  collection,
  doc,
  setDoc,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  updateDoc,
  deleteDoc,
  getDoc,
  onSnapshot,
  Timestamp,
  arrayRemove,
  arrayUnion,
  where,
} from 'firebase/firestore';
import { getDownloadURL, uploadBytes, ref } from 'firebase/storage';

/* =======================================================
   🚀 NEW Group Model (based on your Dart model)
   ======================================================= */

export interface FireBaseChatGroupInfoModel {
  id: string;
  image: string;
  coverImage: string;
  className: string;
  description: string;
  gymId: string;
  gymName: string;
  groupAdmins: string[];
  createdAt?: any;
  lastMessageAt?: any;
  adminInfo: any;
}

/* =======================================================
   🚀 Create New Class / Group
   ======================================================= */
export const createNewFireBaseClass = async (groupId: string, data: any) => {
  try {
    const classRef = doc(db, 'messages', groupId);
    const payload = convertFireBasePayload(data);

    await setDoc(classRef, payload);

    // ⭐ Add default system message
    const defaultMessage = await getFireBaseDefaultMessage();
    const timestampId = Date.now().toString();

    if (defaultMessage) {
      const messagesCol = collection(db, 'messages', groupId, 'chats');

      await addDoc(messagesCol, {
        docId: timestampId,
        hasSeen: false,
        message: defaultMessage,
        fromId: data?.adminInfo?.id,
        toIds: [],
        timeStamp: timestampId,
        contentType: FirebaseContentType?.notification,
      });
    }

    return { success: true, message: 'Group created successfully' };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
};

/* =======================================================
   🚀 Edit / Update Class Group
   ======================================================= */

export const updateFireBaseClass = async (groupId: string, data: Partial<FireBaseChatGroupInfoModel>) => {
  try {
    const classRef = doc(db, 'ClassesChatRoom', groupId);

    await updateDoc(classRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });

    return { success: true, message: 'Group updated successfully' };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
};

/* =======================================================
   🚀 Send Message to Group
   ======================================================= */

export const sendMessageToFireBase = async (groupId: string, fromId: string, toIds: string, message: string, contentType: string) => {
  try {
    const timestampId = Date.now().toString();
    const messagesRef = collection(db, 'messages', groupId, String(groupId));

    await addDoc(messagesRef, {
      id: timestampId,
      content: message,
      contentType: contentType,
      idFrom: fromId,
      idsTo: toIds ?? [],
      image: [],
      hasSeen: false,
      timeStamp: Number(timestampId),
      deleteFrom: null,
      replyTo: null,
    });

    const classRef = doc(db, 'messages', groupId);
    await updateDoc(classRef, { lastMessageAt: serverTimestamp() });

    return { success: true };
  } catch (e) {
    console.error(e);
  }
};

/* =======================================================
   🚀 Delete Group + All Messages (Admin Only)
   ======================================================= */

export const deleteClassGroup = async (groupId: string, userId: string, admins: string[]) => {
  if (!admins.includes(userId)) return { success: false, message: 'Only admins can delete this group' };

  try {
    const msgRef = collection(db, 'ClassesChatRoom', groupId, 'messages');
    const msgs = await getDocs(msgRef);

    await Promise.all(msgs.docs.map((x) => deleteDoc(x.ref)));

    const classRef = doc(db, 'ClassesChatRoom', groupId);
    await deleteDoc(classRef);

    return { success: true, message: 'Group deleted successfully' };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
};

/* =======================================================
   🚀 Fetch All Groups
   ======================================================= */

export const getFireBaseClasses = async () => {
  const snap = await getDocs(collection(db, 'ClassesChatRoom'));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as FireBaseChatGroupInfoModel);
};

/* =======================================================
   🚀 Real-Time Groups Listener
   ======================================================= */

export const listenToFireBaseClasses = (setGroups: (d: FireBaseChatGroupInfoModel[]) => void) => {
  const groupsRef = collection(db, 'messages');

  return onSnapshot(groupsRef, (snap) => {
    const groups = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as FireBaseChatGroupInfoModel[];

    // Sort by last message
    groups.sort((a, b) => {
      const timeA = a.lastMessageAt?.toMillis?.() ?? 0;
      const timeB = b.lastMessageAt?.toMillis?.() ?? 0;
      return timeB - timeA;
    });

    setGroups(groups);
  });
};

/* =======================================================
   🚀 Real-Time Messages Listener
   ======================================================= */

export const listenToClassMessages = (groupId: string, callback: (msgs: any[]) => void) => {
  const msgRef = collection(db, 'messages', groupId, String(groupId));

  const q = query(msgRef, orderBy('timeStamp', 'asc'));

  return onSnapshot(q, (snap) => {
    const msgs = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
    callback(msgs);
  });
};

/**
 * ✅ Toggle archive/unarchive class
 */
export const togglePinClassChat = async (classId: string, userId: string) => {
  try {
    const classRef = doc(db, 'messages', classId);
    const classSnap = await getDoc(classRef);
    const classData = classSnap.data();

    if (!classData) throw new Error('Class group not found');

    const pinnedBy: string[] = classData.pinnedBy || [];
    const isPinned = pinnedBy.includes(userId);

    if (isPinned) {
      // 🔽 UNPIN
      await updateDoc(classRef, {
        pinnedBy: arrayRemove(userId),
      });
    } else {
      // 🔼 PIN (IMPORTANT)
      await updateDoc(classRef, {
        pinnedBy: arrayUnion(userId),
        pinnedAt: Date.now(), // ✅ YAHI LINE MISSING THI
      });
    }

    return {
      success: true,
      message: `Class ${isPinned ? 'unpinned' : 'pinned'} successfully`,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Failed to toggle pin',
    };
  }
};
// export const togglePinClassChat = async (classId: string, userId: string) => {
//   try {
//     const classRef = doc(db, 'messages', classId);
//     const classSnap = await getDoc(classRef);
//     const classData = classSnap.data();

//     if (!classData) throw new Error('Class group not found');

//     // pinnedBy is string[]
//     let pinnedBy: string[] = classData.pinnedBy || [];

//     const isPinned = pinnedBy.includes(userId);

//     if (isPinned) {
//       // Unpin → remove userId
//       pinnedBy = pinnedBy.filter((id) => id !== userId);
//     } else {
//       // Pin → add userId
//       pinnedBy.push(userId);
//     }

//     await updateDoc(classRef, { pinnedBy });

//     return {
//       success: true,
//       message: `Class ${isPinned ? 'unpinned' : 'pinned'} successfully`,
//     };
//   } catch (error: any) {
//     return {
//       success: false,
//       message: error.message || 'Failed to toggle pin',
//     };
//   }
// };

/**
 * ✅ Toggle mute/unmute class notifications
 */
export const toggleMuteClassChat = async (classId: string, userId: string) => {
  try {
    const classRef = doc(db, 'messages', classId);
    const classSnap = await getDoc(classRef);
    const classData = classSnap.data();

    if (!classData) throw new Error('Class group not found');

    let mutedBy: string[] = classData.mutedBy || [];

    const isMuted = mutedBy.includes(userId);

    if (isMuted) {
      // Unmute → remove userId
      mutedBy = mutedBy.filter((id) => id !== userId);
    } else {
      // Mute → add userId
      mutedBy.push(userId);
    }

    await updateDoc(classRef, { mutedBy });

    return {
      success: true,
      message: `Class group notifications ${isMuted ? 'unmuted' : 'muted'} successfully`,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Failed to toggle mute',
    };
  }
};

/**
 * ✅ Delete all chat messages for a class
 */
export const deleteClassChat = async (classId: string, userRole: string) => {
  if (userRole !== 'Admin') {
    return { success: false, message: 'Only admin can delete this class.' };
  }

  try {
    const messagesRef = collection(db, 'messages', classId, 'chats');
    const messagesSnap = await getDocs(messagesRef);
    const deleteMessages = messagesSnap.docs.map((d) => deleteDoc(d.ref));
    await Promise.all(deleteMessages);

    // Delete class document
    const classRef = doc(db, 'messages', classId);
    await deleteDoc(classRef);

    return { success: true, message: 'Class and all messages deleted successfully.' };
  } catch (error: any) {
    console.error('Error deleting class:', error);
    return { success: false, message: error.message || 'Failed to delete class.' };
  }
};
/**
 * ✅ handle upload file
 */
// export const uploadFileAndGetURL = (file: any) => {
//   return new Promise((resolve, reject) => {
//     const storageRef = ref(storage, `chatFiles/${Date.now()}_${file.name}`);
//     const uploadTask = uploadBytesResumable(storageRef, file);
//     uploadTask.on(
//       'state_changed',
//       (snapshot) => {
//         // Optional: progress tracking
//         const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
//         console.log('Upload is ' + progress + '% done');
//       },
//       (error) => {
//         reject(error);
//       },
//       () => {
//         // Upload complete, get URL
//         getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
//           resolve(downloadURL);
//         });
//       },
//     );
//   });
// };
/**
 * Uploads a file to Firebase Storage and returns the URL
 */
export const uploadFileToFirebase = async (file: File, groupId: string) => {
  try {
    const storageRef = ref(storage, `chatFiles/${groupId}/${Date.now()}_${file.name}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    return url;
  } catch (error) {
    console.error('File upload error:', error);
    throw error;
  }
};

/* =======================================================
   🚀 Default Message (Admin Setting)
   ======================================================= */

export const getFireBaseDefaultMessage = async () => {
  const ref = doc(db, 'AppDefaultMessage', 'message');
  const snap = await getDoc(ref);
  return snap.exists() ? snap.data().message : '';
};

export const saveFireBaseDefaultMessage = async (message: string) => {
  const ref = doc(db, 'AppDefaultMessage', 'message');
  await setDoc(ref, { message, updatedAt: serverTimestamp() });
  return { success: true };
};

export const deleteFireBaseDefaultMessage = async () => {
  const ref = doc(db, 'AppDefaultMessage', 'message');
  await deleteDoc(ref);
  return { success: true };
};

export const getUserClassChats = async (userId: string) => {
  const q = query(collection(db, 'messages', 'classId'), where('users', 'array-contains', userId));

  const snapshot = await getDocs(q);

  const chats = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
  console.log('chats:', chats);

  return chats;
};
