import React from 'react';

type Platform = 'telegram' | 'whatsapp' | 'instagram';
const links: Record<
  Platform,
  {
    webLink: string;
    deepLink: string;
  }
> = {
  telegram: {
    webLink: 'https://t.me/$USERNAME',
    deepLink: 'tg://resolve?domain=$USERNAME',
  },
  whatsapp: {
    webLink: 'https://wa.me/$USERNAME',
    deepLink: 'whatsapp://send?phone=+$USERNAME',
  },
  instagram: {
    webLink: 'https://www.instagram.com/$USERNAME',
    deepLink: 'instagram://user?username=$USERNAME',
  },
};

interface Props extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  platform: Platform;
  username: string;
  children: React.ReactNode;
}

const SocialMediaLink: React.FC<Props> = ({
  platform,
  username,
  children,
  ...rest
}) => {
  const { webLink, deepLink } = links[platform];
  // In iphone we can't open 09***** in whatsapp
  // The phone number should start by 98 instead of 0
  const transformedUserName =
    platform === 'whatsapp' ? username.replace(/^0/, '98') : username;
  const deepLinkByUsername = deepLink.replace('$USERNAME', transformedUserName);
  const webLinkByUsername = webLink.replace('$USERNAME', transformedUserName);

  const openFallbackLink = () => {
    const newTab = window.open(webLinkByUsername, '_blank');
    if (!newTab) {
      // If the popup is blocked, navigate in the current tab
      window.location.href = webLinkByUsername;
    }
  };
  const onClickHandler = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // Attempt to open the deep link
    window.location.href = deepLinkByUsername;
    // Fallback to the web link if the deep link fails
    setTimeout(openFallbackLink, 1000);
  };

  return (
    <a
      href={webLinkByUsername}
      onClick={onClickHandler}
      target="_self"
      {...rest}
    >
      {children}
    </a>
  );
};

export default SocialMediaLink;
