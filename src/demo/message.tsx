import {
  Bubble,
  BubbleContent,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
  Page,
  VStack,
} from "@/lib/main";

export default function MessageDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Message</h2>
      <VStack>
        <MessageGroup>
          <Message>
            <MessageAvatar>A</MessageAvatar>
            <MessageContent>
              <MessageHeader>Ada</MessageHeader>
              <Bubble>
                <BubbleContent>The line numbers sit in the same row as the code.</BubbleContent>
              </Bubble>
              <MessageFooter>09:12</MessageFooter>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageAvatar>Y</MessageAvatar>
            <MessageContent>
              <MessageHeader>You</MessageHeader>
              <Bubble>
                <BubbleContent>Copy still keeps the blank lines.</BubbleContent>
              </Bubble>
              <MessageFooter>09:13</MessageFooter>
            </MessageContent>
          </Message>
        </MessageGroup>
      </VStack>
    </Page.Block>
  );
}
