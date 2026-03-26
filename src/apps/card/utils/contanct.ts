import toast from 'react-hot-toast';

export const saveContanct = ({
  contactName,
  phoneNumber,
}: {
  contactName: string;
  phoneNumber: string;
}) => {
  const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${contactName.trim()}\nTEL;TYPE=CELL:${phoneNumber.trim()}\nEND:VCARD`;
  const blob = new Blob([vcard], { type: 'text/vcard' });
  const url = URL.createObjectURL(blob);
  const newLink = document.createElement('a');
  newLink.download = `${contactName}.vcf`;
  newLink.href = url;
  newLink.click();
  newLink.remove();
};
export const shareContanctLink = ({ link }: { link: string }) => {
  if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) {
    navigator
      .share({
        title: 'کارت ویزیت من',
        text: `اپلیکیشن سالونا
لینک کارت ویزیت  من 
${link}`,
      })
      .catch((error) => {
        alert('خطا در اشتراک گذاری اطلاعات. لطفا مجددا تلاش نمایید');
        console.error('Error sharing:', error);
      });
  } else {
    navigator.clipboard
      .writeText(link)
      .then(() => {
        toast.success('لینک با موفقیت کپی شد');
      })
      .catch((error) => {
        toast.error('خطا در کپی کردن لینک. لطفا مجددا تلاش نمایید');
        console.error('Error copying text:', error);
      });
  }
};
