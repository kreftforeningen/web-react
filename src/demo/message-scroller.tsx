import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerViewport,
  Page,
} from "@/lib/main";

const messages = Array.from({ length: 24 }, (_, index) => `Message ${index + 1}`);

export default function MessageScrollerDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Message scroller</h2>
      <p className="app-muted-text-sm">
        Scroll up. A button appears and jumps back to the latest message.
      </p>
      <MessageScroller>
        <MessageScrollerViewport>
          <MessageScrollerContent>
            {messages.map((message) => (
              <MessageScrollerItem key={message}>{message}</MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </Page.Block>
  );
}
