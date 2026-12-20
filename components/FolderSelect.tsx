import type { Folder } from "@/lib/links";

type FolderSelectProps = {
  folders: Folder[];
  /** 선택된 폴더 id. 아직 고르지 않았으면 빈 문자열 */
  value: string;
  onChange: (id: string) => void;
};

export default function FolderSelect({ folders, value, onChange }: FolderSelectProps) {
  return (
    <select
      required
      aria-label="폴더"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="cursor-pointer rounded-lg border border-foreground/20 bg-background px-3 py-2"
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
  );
}
