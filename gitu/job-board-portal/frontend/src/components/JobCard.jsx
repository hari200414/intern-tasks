import { Link } from "react-router-dom";
import { MapPin, Briefcase, Clock, DollarSign } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const JobCard = ({ job }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {job.title}
          </h3>
          <p className="text-lg text-gray-700 font-medium">{job.company}</p>
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
          {job.type}
        </span>
      </div>

      <div className="flex items-center space-x-4 text-gray-600 mb-4">
        <div className="flex items-center">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{job.location}</span>
        </div>
        <div className="flex items-center">
          <Clock className="h-4 w-4 mr-1" />
          <span className="text-sm">
            {formatDistanceToNow(new Date(job.postedDate), { addSuffix: true })}
          </span>
        </div>
      </div>

      <p className="text-gray-600 mb-4 line-clamp-2">{job.description}</p>

      {job.salary && job.salary.min && (
        <div className="flex items-center text-green-600 mb-4">
          <DollarSign className="h-4 w-4 mr-1" />
          <span className="text-sm font-medium">
            ${job.salary.min.toLocaleString()} - $
            {job.salary.max.toLocaleString()} {job.salary.currency}
          </span>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div className="flex flex-wrap gap-2">
          {job.tags?.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          to={`/job/${job._id}`}
          className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
