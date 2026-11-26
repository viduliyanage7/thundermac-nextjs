'use client';

import { Editor, EditorState, convertFromRaw } from 'draft-js';
import { useState } from 'react';

type Product = {
  id: number;
  name: string;
  description: string;
  short_description: string;
  inventory: number;
  main_image: string;
  sub_images?: string;
  price: number;
};
type Props = {
  product: Product;
};

export default function MainDescription({ product }: Props) {
  const [maindescription, setMaindescription] = useState(() => {
    try {
      const raw =
        typeof product.description === 'string'
          ? JSON.parse(product.description)
          : product.description;

      const contentState = convertFromRaw(raw);
      return EditorState.createWithContent(contentState);
    } catch {
      return EditorState.createEmpty();
    }
  });

  const hasText = maindescription.getCurrentContent().hasText();

  if (!hasText) {
    return null; // Hide the component if no content
  }

  return (
    <div className="lg:col-span-2 rich-text text-sm text-[#6E6E73] bg-white p-10 rounded-xl shadow-xl">
      <Editor
        editorState={maindescription}
        onChange={setMaindescription}
        readOnly={true}
      />
    </div>
  );
}
