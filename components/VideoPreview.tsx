"use client";

interface VideoInfo {
  title: string;
  filename: string;
  extension?: string;
  sizeFormatted: string;
  contentType?: string | null;
  downloadAvailable: boolean;
  url: string;
}

interface VideoPreviewProps {
  info: VideoInfo;
  onDownload: () => void;
  isDownloading: boolean;
}

export default function VideoPreview({
  info,
  onDownload,
  isDownloading,
}: VideoPreviewProps) {
  return (
    <div className="mt-8 animate-slide-up">
      <div className="rounded-2xl border border-border-grey bg-black-surface p-6 shadow-xl shadow-black/40 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
          {/* Thumbnail placeholder */}
          <div className="flex h-28 w-full shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gradient-to-br from-gold/15 to-transparent sm:h-32 sm:w-44">
            <svg
              className="h-11 w-11 text-gold/80"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-[17px] font-semibold text-white">
              {info.title}
            </h3>
            <p className="mt-1 truncate text-sm text-muted-grey">
              {info.filename}
            </p>

            <div className="mt-3.5 flex flex-wrap gap-2 text-xs">
              {info.extension && (
                <span className="rounded-full border border-gold/20 bg-gold/10 px-2.5 py-1 font-medium text-gold">
                  {info.extension.toUpperCase().replace(".", "")}
                </span>
              )}
              <span className="rounded-full border border-border-grey bg-white/[0.03] px-2.5 py-1 text-muted-grey">
                {info.sizeFormatted}
              </span>
              {info.contentType && (
                <span className="hidden rounded-full border border-border-grey bg-white/[0.03] px-2.5 py-1 text-muted-grey sm:inline">
                  {info.contentType}
                </span>
              )}
            </div>

            <button
              onClick={onDownload}
              disabled={isDownloading || !info.downloadAvailable}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-black shadow-lg shadow-gold/15 transition-all hover:bg-gold-light hover:shadow-gold/25 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {isDownloading ? (
                <>
                  <svg
                    className="h-4.5 w-4.5 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Preparing...
                </>
              ) : (
                <>
                  <svg
                    className="h-4.5 w-4.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  Download Video
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
