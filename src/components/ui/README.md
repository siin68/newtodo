# UI Components cho Todo App

Bộ components UI được thiết kế cho Todo App với TailwindCSS và TypeScript.

## Components

### Button
Component button với nhiều variants và states.

**Props:**
- `variant`: 'primary' | 'secondary' | 'danger' | 'success' | 'outline'
- `size`: 'sm' | 'md' | 'lg'
- `isLoading`: boolean - Hiển thị loading spinner
- `isDisabled`: boolean - Vô hiệu hóa button
- `fullWidth`: boolean - Chiếm full width
- `className`: string - Custom CSS classes

**Ví dụ:**
```tsx
import { Button } from '@/components/ui';

<Button variant="primary" size="md" onClick={handleClick}>
  Click me
</Button>

<Button variant="danger" isLoading>
  Đang xử lý...
</Button>
```

---

### Input
Component input field với label, error, và icons.

**Props:**
- `label`: string - Label cho input
- `error`: string - Thông báo lỗi
- `helperText`: string - Text hướng dẫn
- `isDisabled`: boolean - Vô hiệu hóa input
- `isReadOnly`: boolean - Chỉ đọc
- `isRequired`: boolean - Bắt buộc nhập
- `fullWidth`: boolean - Chiếm full width
- `leftIcon`: ReactNode - Icon bên trái
- `rightIcon`: ReactNode - Icon bên phải
- `className`: string - Custom CSS classes

**Ví dụ:**
```tsx
import { Input } from '@/components/ui';

<Input
  label="Tên task"
  placeholder="Nhập tên task..."
  isRequired
  fullWidth
/>

<Input
  label="Email"
  type="email"
  error="Email không hợp lệ"
/>
```

---

### Textarea
Component textarea với label và error handling.

**Props:**
- `label`: string - Label cho textarea
- `error`: string - Thông báo lỗi
- `helperText`: string - Text hướng dẫn
- `isDisabled`: boolean - Vô hiệu hóa
- `isReadOnly`: boolean - Chỉ đọc
- `isRequired`: boolean - Bắt buộc nhập
- `fullWidth`: boolean - Chiếm full width
- `resize`: 'none' | 'vertical' | 'horizontal' | 'both'
- `className`: string - Custom CSS classes

**Ví dụ:**
```tsx
import { Textarea } from '@/components/ui';

<Textarea
  label="Mô tả"
  placeholder="Nhập mô tả chi tiết..."
  rows={4}
  fullWidth
/>
```

---

### Card
Component card với header, body, và footer.

**Props:**
- `variant`: 'default' | 'bordered' | 'elevated' | 'flat'
- `padding`: 'none' | 'sm' | 'md' | 'lg'
- `hoverable`: boolean - Hiệu ứng hover
- `isClickable`: boolean - Có thể click
- `isDisabled`: boolean - Vô hiệu hóa
- `className`: string - Custom CSS classes
- `onClick`: () => void - Click handler

**Sub-components:**
- `CardHeader` - Header với title, subtitle, action
- `CardBody` - Nội dung chính
- `CardFooter` - Footer với border-top

**Ví dụ:**
```tsx
import { Card, CardHeader, CardBody, CardFooter, Button } from '@/components/ui';

<Card variant="elevated" hoverable>
  <CardHeader
    title="Todo Item"
    subtitle="Created 2 hours ago"
    action={<Button size="sm">Edit</Button>}
  />
  <CardBody>
    <p>Nội dung task ở đây...</p>
  </CardBody>
  <CardFooter>
    <Button variant="danger" size="sm">Delete</Button>
  </CardFooter>
</Card>
```

---

### Checkbox
Component checkbox với label và error handling.

**Props:**
- `label`: string - Label cho checkbox
- `isChecked`: boolean - Trạng thái checked
- `isDisabled`: boolean - Vô hiệu hóa
- `isIndeterminate`: boolean - Trạng thái indeterminate
- `error`: string - Thông báo lỗi
- `className`: string - Custom CSS classes
- `onChange`: (checked: boolean) => void - Change handler

**Ví dụ:**
```tsx
import { Checkbox } from '@/components/ui';

<Checkbox
  label="Hoàn thành task"
  isChecked={completed}
  onChange={(checked) => setCompleted(checked)}
/>
```

---

### Badge
Component badge để hiển thị status hoặc tags.

**Props:**
- `variant`: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
- `size`: 'sm' | 'md' | 'lg'
- `rounded`: boolean - Bo tròn hoàn toàn
- `className`: string - Custom CSS classes

**Ví dụ:**
```tsx
import { Badge } from '@/components/ui';

<Badge variant="success">Completed</Badge>
<Badge variant="warning" rounded>Pending</Badge>
<Badge variant="danger" size="sm">Urgent</Badge>
```

---

### Select
Component dropdown select với options.

**Props:**
- `label`: string - Label cho select
- `options`: SelectOption[] - Danh sách options
- `error`: string - Thông báo lỗi
- `helperText`: string - Text hướng dẫn
- `isDisabled`: boolean - Vô hiệu hóa
- `isRequired`: boolean - Bắt buộc chọn
- `fullWidth`: boolean - Chiếm full width
- `placeholder`: string - Placeholder text
- `className`: string - Custom CSS classes

**Ví dụ:**
```tsx
import { Select } from '@/components/ui';

const options = [
  { value: 'low', label: 'Low Priority' },
  { value: 'medium', label: 'Medium Priority' },
  { value: 'high', label: 'High Priority' },
];

<Select
  label="Priority"
  options={options}
  placeholder="Chọn mức độ ưu tiên"
  fullWidth
/>
```

---

### Modal
Component modal/dialog với overlay.

**Props:**
- `isOpen`: boolean - Trạng thái mở/đóng
- `onClose`: () => void - Close handler
- `title`: string - Tiêu đề modal
- `size`: 'sm' | 'md' | 'lg' | 'xl' | 'full'
- `closeOnOverlayClick`: boolean - Đóng khi click overlay
- `closeOnEsc`: boolean - Đóng khi nhấn ESC
- `showCloseButton`: boolean - Hiển thị nút đóng
- `className`: string - Custom CSS classes

**Sub-components:**
- `ModalFooter` - Footer cho modal

**Ví dụ:**
```tsx
import { Modal, ModalFooter, Button } from '@/components/ui';

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Tạo Task Mới"
  size="md"
>
  <div>
    <Input label="Tên task" fullWidth />
    <Textarea label="Mô tả" fullWidth />
  </div>
  
  <ModalFooter>
    <Button variant="outline" onClick={() => setIsOpen(false)}>
      Hủy
    </Button>
    <Button variant="primary" onClick={handleSubmit}>
      Tạo Task
    </Button>
  </ModalFooter>
</Modal>
```

---

## Import

Tất cả components có thể import từ `@/components/ui`:

```tsx
import {
  Button,
  Input,
  Textarea,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Checkbox,
  Badge,
  Select,
  Modal,
  ModalFooter,
} from '@/components/ui';
```

## Styling

Tất cả components đều hỗ trợ `className` prop để custom styling với TailwindCSS:

```tsx
<Button className="mt-4 shadow-lg">
  Custom Button
</Button>

<Card className="border-2 border-blue-500">
  Custom Card
</Card>
```

## TypeScript

Tất cả components đều có TypeScript types được export:

```tsx
import type { ButtonProps, InputProps, CardProps } from '@/components/ui';
```
