import PostComposer from '../components/Composer/PostComposer';

const ComposerPage = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Compose Post</h1>
        <p>Create and publish content across all your platforms</p>
      </div>
      <PostComposer />
    </div>
  );
};

export default ComposerPage;
