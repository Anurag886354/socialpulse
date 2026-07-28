import PostHistory from '../components/History/PostHistory';

const ScheduledPage = () => {
  return (
    <div className="page-container">
      <PostHistory
        statusFilter="scheduled"
        title="Scheduled Posts"
        subtitle="Posts waiting to be published at their scheduled time"
      />
    </div>
  );
};

export default ScheduledPage;
