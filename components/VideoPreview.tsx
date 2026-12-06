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
      <div className="bg-black-surface border border-border-grey rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/40">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          {/* Thumbnail placeholder */}
          <div className="w-full sm:w-48 h-28 sm:h-32 rounded-xl bg-gradient-to-br from-gold/20 to-black-surface border border-gold/30 flex items-center justify-center flex-shrink-0">
            <svg
              className="w-12 h-12 text-gold"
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

          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-white truncate">
              {info.title}
            </h3>
            <p className="text-sm text-muted-grey mt-1 truncate">
              {info.filename}
            </p>

            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              {info.extension && (
                <span className="px-3 py-1 rounded-full bg-gold/10 text-gold border border-gold/20">
                  {info.extension.toUpperCase().replace(".", "")}
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-white/5 text-muted-grey border border-border-grey">
                {info.sizeFormatted}
              </span>
              {info.contentType && (
                <span className="px-3 py-1 rounded-full bg-white/5 text-muted-grey border border-border-grey hidden sm:inline">
                  {info.contentType}
                </span>
              )}
            </div>

            <button
              onClick={onDownload}
              disabled={isDownloading || !info.downloadAvailable}
              className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gold hover:bg-gold-light text-black font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-gold/20 hover:shadow-gold/30"
            >
              {isDownloading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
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
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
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
