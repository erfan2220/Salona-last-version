import { Dispatch, SetStateAction, useEffect } from 'react';

interface OTPCredential extends Credential {
  code: string;
}

const useAutofillSMS = (setOTP: Dispatch<SetStateAction<string>>) => {
  useEffect(() => {
    if ('OTPCredential' in window) {
      const ac = new AbortController();
      // Requesting OTP...
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (navigator.credentials.get as any)({
        otp: { transport: ['sms'] },
        signal: ac.signal,
      })
        .then((credential: OTPCredential) => {
          if (credential?.code) setOTP(credential.code);
        })
        .catch((err: Error) => {
          console.error('Error reading OTP:' + err.message);
        });
      return () => {
        // Cleaning up...
        ac.abort();
      };
    }
  }, []);
};

export default useAutofillSMS;
