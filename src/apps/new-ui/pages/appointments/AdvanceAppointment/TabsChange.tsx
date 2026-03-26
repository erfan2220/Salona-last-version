import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TabsChange() {
  return (
    <div className="p-6">
      <Tabs defaultValue="information" className="mx-auto w-full max-w-3xl">
        <TabsList className="mb-6 flex w-full justify-start gap-8 text-[#2D0A48] bg-transparent pb-0">
          <TabsTrigger
            value="information"
            className="text-muted-foreground data-[state=active]:text-[#AA00FF] data-[state=active]:border-b-[#AA00FF] rounded-none bg-transparent px-0 py-2 pb-3 data-[state=active]:border-b-4 data-[state=active]:bg-transparent"
          >
            مشخصات
          </TabsTrigger>
          <TabsTrigger
            value="time"
            className="text-muted-foreground data-[state=active]:text-[#AA00FF] data-[state=active]:border-b-[#AA00FF] rounded-none bg-transparent px-0 py-2 pb-3 data-[state=active]:border-b-4 data-[state=active]:bg-transparent"
          >
            وقت نوبت
          </TabsTrigger>
          <TabsTrigger
            value="send"
            className="text-muted-foreground data-[state=active]:text-[#AA00FF] data-[state=active]:border-b-[#AA00FF] rounded-none bg-transparent px-0 py-2 pb-3 data-[state=active]:border-b-4 data-[state=active]:bg-transparent"
          >
            ارسال
          </TabsTrigger>
        </TabsList>
        <TabsContent value="information" className="p-0">
          <h3 className="text-lg font-medium">Account</h3>
          <p className="text-muted-foreground mt-2 text-sm">
            Manage your account settings and preferences.
          </p>
        </TabsContent>
        <TabsContent value="time" className="p-0">
          <h3 className="text-lg font-medium">Password</h3>
          <p className="text-muted-foreground mt-2 text-sm">
            Change your password here. After saving, you&apos;ll be logged out.
          </p>
        </TabsContent>
        <TabsContent value="send" className="p-0">
          <h3 className="text-lg font-medium">Settings</h3>
          <p className="text-muted-foreground mt-2 text-sm">
            Configure your application preferences and settings.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
