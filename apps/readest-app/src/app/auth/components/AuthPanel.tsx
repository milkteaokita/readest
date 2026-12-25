import { useRef, useState } from 'react';
import Image from 'next/image';
import type { SupabaseClient } from '@supabase/supabase-js';
import { MdQrCode2 } from 'react-icons/md';
import { useTranslation } from '@/hooks/useTranslation';
import { SignInButton, type OAuthProvider } from './ProviderLogin';
import CodeSignIn from './CodeSignIn';
import EmailPasswordAuth from './EmailPasswordAuth';
import ReadestCloudOptIn from './ReadestCloudOptIn';

interface AuthPanelProps {
  supabaseClient: SupabaseClient;
  redirectTo?: string;
  magicLink?: boolean;
  onProviderSignIn?: (provider: OAuthProvider) => Promise<void>;
}

export default function AuthPanel({
  supabaseClient,
  redirectTo,
  magicLink = false,
}: AuthPanelProps) {
  const _ = useTranslation();
  const [codeSignIn, setCodeSignIn] = useState(false);
  const pendingCloudChoice = useRef<Promise<unknown> | null>(null);
  void pendingCloudChoice;

  return (
    <div className='flex w-full max-w-sm flex-col items-center gap-6'>
      <div className='flex flex-col items-center gap-3 text-center'>
        <Image src='/icon.png' alt='' width={56} height={56} className='eink-bordered rounded-xl' />
        <div>
          <h1 className='text-xl font-semibold tracking-tight'>{_('Sign in to Readest')}</h1>
          <p className='text-base-content/70 mt-1.5 text-sm leading-relaxed'>
            {_('Sync your library, reading progress, and highlights across your devices.')}
          </p>
        </div>
      </div>
      {codeSignIn ? (
        <CodeSignIn supabaseClient={supabaseClient} onCancel={() => setCodeSignIn(false)} />
      ) : (
        <>
          <div className='flex w-full flex-col gap-2.5'>
            <SignInButton
              Icon={MdQrCode2}
              label={_('Sign in with a QR code')}
              onClick={() => setCodeSignIn(true)}
            />
          </div>
          <div className='flex w-full items-center gap-3' aria-hidden='true'>
            <hr className='border-base-300 flex-1 border-t' />
            <span className='text-base-content/50 text-xs'>{_('or continue with email')}</span>
            <hr className='border-base-300 flex-1 border-t' />
          </div>
          <EmailPasswordAuth
            supabaseClient={supabaseClient}
            redirectTo={redirectTo}
            magicLink={magicLink}
          />
        </>
      )}
      <ReadestCloudOptIn
        onPendingWrite={(write) => {
          pendingCloudChoice.current = write;
        }}
      />
    </div>
  );
}
