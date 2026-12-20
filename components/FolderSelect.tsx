import type { Folder } from "@/lib/links";

type FolderSelectProps = {
  folders: Folder[];
  /** 선택된 폴더 id. 아직 고르지 않았으면 빈 문자열 */
  value: string;
  onChange: (id: string) => void;
};

export default function FolderSelect({ folders, value, onChange }: FolderSelectProps) {
  return (
    <div className="relative">
      <select
        required
        aria-label="폴더"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="field cursor-pointer appearance-none pr-10 invalid:text-[var(--placeholder)]"
      >
        <option value="" disabled>
          폴더 선택
        </option>
        {folders.map((folder) => (
          <option key={folder.id} value={folder.id}>
            {folder.name}
          </option>
        ))}
      </select>
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-4 size-2 -translate-y-3/4 rotate-45 border-r-2 border-b-2 border-[var(--text-sub)]"
      />
    </div>
  );
}
