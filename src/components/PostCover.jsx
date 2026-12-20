/* Generated article cover: navy field, technical grid, the topic icon.
   No photography, no request. Decorative. */
export default function PostCover({ post, size = 30 }) {
  return (
    <span className="post-cover" aria-hidden="true">
      <span className="post-cover__grid" />
      <span className="post-cover__ring" />
      <span className="post-cover__icon"><post.Icon size={size} /></span>
      <span className="post-cover__cat">{post.category}</span>
    </span>
  );
}
