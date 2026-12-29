/**
 * Cụm cuối form: chỉ checkbox hoạt động. Nút điều khoản và nút gửi để trình bày, bấm vào không làm gì (theo yêu cầu bản demo).
 * Khi có backend: đổi nút gửi thành type="submit" và xử lý trong onSubmit của form.
 */
export function Agree({ submit }: { submit: string }) {
  return (
    <div className="sm:col-span-2">
      <label className="flex items-start gap-3.5 leading-7">
        <input type="checkbox" name="dong-y" className="tick" />
        Tôi đã đọc và đồng ý với điều khoản và chính sách riêng tư
      </label>
      <button type="button" className="mt-1.5 ml-[2.475rem] min-h-11 text-left text-soft underline underline-offset-[6px]">Điều khoản và chính sách riêng tư</button>
      <button type="button" className="btn btn-blue mt-4 min-h-14 w-full">{submit}</button>
    </div>
  );
}
