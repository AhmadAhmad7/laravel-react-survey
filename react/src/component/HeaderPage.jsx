import TButton from "../core/TButton";

export default function HeaderPage({ title = '', button = false, children }) {
  return (
    <div>
      {/* Header row with title and button */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
        </div>
        {button && (
          <TButton
            to={'/surveys/create'}
            variant="primary"
            size="md"
            icon={<TButton.Icons.Add />}
          >
            Create New Survey
          </TButton>
        )}
      </div>
      
      {/* Children content goes here - below the header */}
      {children && (
        <div className="header-children">
          {children}
        </div>
      )}
    </div>
  );
}