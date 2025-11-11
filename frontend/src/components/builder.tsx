'use client';

import { useState } from 'react';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import TextBlock from './blocks/text-block';
import ImageBlock from './blocks/image-block';

const SortableItem = ({ id, block, content, handleContentChange }: { id: string, block: { type: string }, content: string, handleContentChange: (id: string, content: string) => void }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const renderBlock = () => {
    switch (block.type) {
      case 'text':
        return <TextBlock content={content} onChange={(newContent) => handleContentChange(id, newContent)} />;
      case 'image':
        return <ImageBlock content={content} onChange={(newContent) => handleContentChange(id, newContent)} />;
      default:
        return null;
    }
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {renderBlock()}
    </div>
  );
};

export default function Builder() {
  const [blocks, setBlocks] = useState([
    { id: '1', type: 'text', content: 'This is a text block.' },
    { id: '2', type: 'image', content: 'https://via.placeholder.com/150' },
    { id: '3', type: 'text', content: 'This is another text block.' },
  ]);
  const [title, setTitle] = useState('My Page');
  const [slug, setSlug] = useState('my-page');

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setBlocks((blocks) => {
        const oldIndex = blocks.findIndex((block) => block.id === active.id);
        const newIndex = blocks.findIndex((block) => block.id === over.id);
        return arrayMove(blocks, oldIndex, newIndex);
      });
    }
  };

  const addBlock = (type: string) => {
    const newBlock = { id: `${blocks.length + 1}`, type, content: '' };
    if (type === 'image') {
      newBlock.content = 'https://via.placeholder.com/150';
    }
    setBlocks((blocks) => [...blocks, newBlock]);
  };

  const handleContentChange = (id: string, content: string) => {
    setBlocks((blocks) =>
      blocks.map((block) => (block.id === id ? { ...block, content } : block))
    );
  };

  const handleSave = async () => {
    try {
      const res = await fetch('/api/pages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          slug_en: slug,
          slug_ar: slug,
          title_en: title,
          title_ar: title,
          blocks_json: blocks,
          status: 'draft',
        }),
      });
      const data = await res.json();
      console.log('Page saved:', data);
    } catch (error) {
      console.error('Error saving page:', error);
    }
  };

  return (
    <div style={{ display: 'flex' }}>
      <div style={{ width: '200px', padding: '10px', borderRight: '1px solid #ccc' }}>
        <h3>Blocks</h3>
        <button onClick={() => addBlock('text')}>Add Text</button>
        <button onClick={() => addBlock('image')}>Add Image</button>
        <button onClick={handleSave}>Save</button>
      </div>
      <div style={{ flex: 1, padding: '10px' }}>
        <div>
          <label>Title:</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label>Slug:</label>
          <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} />
        </div>
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={blocks.map(block => block.id)} strategy={verticalListSortingStrategy}>
            {blocks.map((block) => (
              <SortableItem key={block.id} id={block.id} block={block} content={block.content} handleContentChange={handleContentChange} />
            ))}
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
}
