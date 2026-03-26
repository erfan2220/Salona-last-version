import { createContext, useContext, ReactNode, useMemo } from 'react';
import useLocalStorage from 'use-local-storage';
import { IUser } from '@appointment/utils/types';
import { appointmentRoutes } from '@appointment/routes';

interface IStoredAccount extends IUser {
  authToken: string;
}
interface MultiAccountsContextType {
  multipleAccountsData?: {
    pointer: number;
    [userId: number]: IStoredAccount;
  };
  currectAccount?: IStoredAccount;
  addAccount: (token: string, user: IUser) => void;
  updateAccount: (user: IUser) => void;
  switchAccount: (userId: number) => void;
  logOutAccount: (userId: number) => void;
}
const MultiAccountsContext = createContext<
  MultiAccountsContextType | undefined
>(undefined);

export const MultiAccountsProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [multipleAccountsData, setMultipleAccountsData] = useLocalStorage<
    | {
        pointer: number;
        [userId: number]: IStoredAccount;
      }
    | undefined
  >('accounts', undefined);
  const currectAccount = useMemo(
    () =>
      multipleAccountsData
        ? multipleAccountsData[multipleAccountsData.pointer]
        : undefined,
    [multipleAccountsData],
  );
  const switchAccount = (userId: number) => {
    if (currectAccount?.id === userId) return;
    setMultipleAccountsData((prevData) => ({ ...prevData, pointer: userId }));
    setTimeout(() => {
      window.location.href = appointmentRoutes.explore;
    }, 100);
  };
  const addAccount = (token: string, user: IUser) => {
    const obj = multipleAccountsData
      ? { ...multipleAccountsData }
      : ({} as {
          [userId: number]: IStoredAccount;
          pointer: number;
        });
    obj[user.id] = { ...user, authToken: token };
    setMultipleAccountsData({
      ...obj,
      pointer: user.id,
    });
  };
  const updateAccount = (user: IUser) => {
    setMultipleAccountsData((prevData) => {
      if (prevData?.[user.id]) {
        return {
          ...prevData,
          [user.id]: {
            ...prevData[user.id],
            ...user,
          },
        };
      }
      return;
    });
  };
  const logOutAccount = (userId: number) => {
    if (!multipleAccountsData) return;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { [userId]: _, pointer, ...rest } = multipleAccountsData;
    if (Object.keys(rest).length === 0) {
      localStorage.clear();
      window.location.href = '/';
    } else {
      let newPointer = pointer;
      if (multipleAccountsData.pointer === userId) {
        const firstId = Object.keys(rest)[0];
        newPointer = +firstId;
      }
      setMultipleAccountsData({
        ...rest,
        pointer: newPointer,
      });
      setTimeout(() => {
        window.location.href = appointmentRoutes.explore;
      }, 100);
    }
  };

  return (
    <MultiAccountsContext.Provider
      value={{
        multipleAccountsData,
        currectAccount,
        addAccount,
        updateAccount,
        switchAccount,
        logOutAccount,
      }}
    >
      {children}
    </MultiAccountsContext.Provider>
  );
};

export const useMultiAccounts = () => {
  const context = useContext(MultiAccountsContext);
  if (!context) {
    throw new Error('useMultiAccounts must be used within a ThemeProvider!');
  }
  return context;
};
