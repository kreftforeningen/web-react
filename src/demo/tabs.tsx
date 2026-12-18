import { Page, Tabs, TabsContent, TabsList, TabsTrigger, VStack } from "@/lib/main";

export default function TabsDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2 className="margin">Tabs</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Default</h3>
          <Tabs defaultValue="account">
            <TabsList>
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
            </TabsList>
            <TabsContent value="account">
              Make changes to your account here.
            </TabsContent>
            <TabsContent value="password">Change your password here.</TabsContent>
            <TabsContent value="team">Invite people to your team.</TabsContent>
          </Tabs>
        </VStack>
        <VStack gap={3}>
          <h3>Disabled tab</h3>
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="billing" disabled>
                Billing
              </TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">A summary of the current plan.</TabsContent>
            <TabsContent value="settings">Notification and profile settings.</TabsContent>
          </Tabs>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
