const LessonPlayer = ({ lesson, onComplete, completed }) => {
  return (
    <div className="border p-4 rounded shadow mb-4">
      <h4 className="font-semibold text-lg">{lesson.title}</h4>
      {lesson.videoUrl && (
        <video src={lesson.videoUrl} controls className="w-full mt-2 rounded"></video>
      )}
      <div className="mt-2">
        <button 
          onClick={onComplete} 
          className={`px-4 py-2 rounded ${completed ? 'bg-green-500 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
        >
          {completed ? "Completed" : "Mark as Complete"}
        </button>
      </div>
      <div className="mt-2" dangerouslySetInnerHTML={{ __html: lesson.contentHtml }} />
    </div>
  );
};

export default LessonPlayer;
