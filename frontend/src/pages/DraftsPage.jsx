import PostHistory from '../components/History/PostHistory';

const DraftsPage = () => {
  return (
    <div className="page-container">
      <PostHistory
        statusFilter="draft"
        title="Drafts"
        subtitle="Your saved drafts — edit and publish when ready"
      />
    </div>
  );
};

export default DraftsPage;
