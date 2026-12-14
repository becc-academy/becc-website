import { toast } from 'sonner';

/**
 * Share a link with the device's share sheet when it has one,
 * otherwise copy the link and confirm with a toast.
 */
export const shareLink = async (title: string, url: string): Promise<void> => {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, url });
      return;
    } catch (error) {
      // The person closed the share sheet: nothing to do
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    toast.success('Link copied');
  } catch {
    toast.error(`Couldn't copy the link. Here it is: ${url}`);
  }
};
