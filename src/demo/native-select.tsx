import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  VStack,
} from "@/lib/main";

export default function NativeSelectDemo() {
  return (
    <>
      <h2>Native Select</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Default</h3>
          <NativeSelect>
            <NativeSelectOption value="">Select a host</NativeSelectOption>
            <NativeSelectOption value="airbnb">Airbnb</NativeSelectOption>
            <NativeSelectOption value="booking">Booking.com</NativeSelectOption>
            <NativeSelectOption value="vrbo">Vrbo</NativeSelectOption>
          </NativeSelect>
        </VStack>
        <VStack gap={3}>
          <h3>Groups</h3>
          <NativeSelect defaultValue="oslo">
            <NativeSelectOptGroup label="Europe">
              <NativeSelectOption value="oslo">Oslo</NativeSelectOption>
              <NativeSelectOption value="stockholm">Stockholm</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label="America">
              <NativeSelectOption value="new-york">New York</NativeSelectOption>
              <NativeSelectOption value="toronto">Toronto</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
        </VStack>
        <VStack gap={3}>
          <h3>Disabled</h3>
          <NativeSelect disabled defaultValue="airbnb">
            <NativeSelectOption value="airbnb">Airbnb</NativeSelectOption>
          </NativeSelect>
        </VStack>
      </VStack>
    </>
  );
}
