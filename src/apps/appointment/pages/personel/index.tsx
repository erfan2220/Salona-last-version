import personelVector from '@appointment/assets/images/personel.svg';
import { useCancelRelationship } from '@appointment/services/Personel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert } from '@/components/ui/alert-dialog';
import PersonelAsAdminList from './+component/PersonelAsAdminList';
import PersonelAsPersonelList from './+component/PersonelAsPersonelList';

const PersonelList = () => {
  // ============================================
  // ================ CANECL ====================
  // ============================================
  const { mutate: cancelRelationship } = useCancelRelationship();
  const cancelRelationshipHandler = (phoneNumber: string) => {
    Alert.fire({
      text: `آیا از اتمام همکاری اطمینان دارید؟`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed) cancelRelationship({ phone_number: phoneNumber });
    });
  };
  // ============================================
  return (
    <div className="min-h-screen">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          پرسنل / مدیران
        </p>
      </div>
      <img
        src={personelVector}
        className="w-60 lg:w-68 h-auto min-h-48 mx-auto -translate-y-24 -mb-28"
      />
      <div className="max-w-[768px] mx-auto p-5 space-y-3">
        <Tabs
          dir="rtl"
          className="w-full flex-1 flex flex-col z-10"
          defaultValue="personel"
        >
          <TabsList className="w-full gap-2">
            <TabsTrigger
              value="personel"
              className="relative flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
            >
              پرسنل من
            </TabsTrigger>
            <TabsTrigger
              value="admins"
              className="relative flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
            >
              مدیران من
            </TabsTrigger>
          </TabsList>
          <TabsContent value="personel" className="flex-1 py-5">
            <PersonelAsAdminList
              cancelRelationshipHandler={cancelRelationshipHandler}
            />
          </TabsContent>
          <TabsContent value="admins" className="flex-1 py-5">
            <PersonelAsPersonelList
              cancelRelationshipHandler={cancelRelationshipHandler}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PersonelList;
