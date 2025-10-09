import { Message, MessageContent } from '@/components/ui/shadcn-io/ai/message';

import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from '@/components/ui/shadcn-io/ai/conversation';
// import { Input } from '@/shared/ui/ui/input';
import { PromptInputSubmit, PromptInputTextarea } from '@/components/ui/shadcn-io/ai/prompt-input';

export function Conversation1() {
  return (
    <div className="flex h-full w-full">
      <div className="flex flex-col flex-1 h-full w-full">
        {/* Сообщения */}
        <Conversation className="flex-1 w-full overflow-y-auto border rounded-lg">
          <ConversationContent>
            <Message from="user">
              <MessageContent>Hi there!</MessageContent>
            </Message>
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>

        {/* Инпут внизу */}
        <div className="relative mt-2 w-full">
          <PromptInputTextarea
            placeholder="Say something..."
            className="w-full pr-12 resize-none border rounded-lg"
          />
          <PromptInputSubmit
            status={status === 'streaming' ? 'streaming' : 'ready'}
            className="absolute bottom-2 right-2"
          />
        </div>
      </div>
    </div>
    // <div
    //   // className="max-w-4xl mx-auto p-6 relative size-full rounded-lg border h-[600px]"
    //   className="flex"
    // >
    //   <div className="flex flex-col h-full">
    //     <Conversation className="relative w-full" style={{ height: '500px' }}>
    //       <ConversationContent>
    //         <Message from={'user'}>
    //           <MessageContent>Hi there!</MessageContent>
    //         </Message>
    //       </ConversationContent>
    //       <ConversationScrollButton />
    //     </Conversation>

    //     <div
    //       // onSubmit={handleSubmit}
    //       className="mt-4 w-full max-w-2xl mx-auto relative"
    //     >
    //       <PromptInputTextarea
    //         // value={input}
    //         placeholder="Say something..."
    //         // onChange={(e) => setInput(e.currentTarget.value)}
    //         className="pr-12"
    //       />
    //       <PromptInputSubmit
    //         status={status === 'streaming' ? 'streaming' : 'ready'}
    //         // disabled={!input.trim()}
    //         className="absolute bottom-1 right-1"
    //       />
    //     </div>
    //   </div>
    // </div>
  );
}
