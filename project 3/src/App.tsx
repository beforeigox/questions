import { useState, useEffect } from 'react';
import Onboarding from './components/Onboarding';
import QuestionInterface from './components/QuestionInterface';
import { StorytellerRole, Story, Question } from './types';
import { questions } from './questionsData';
import { supabase } from './supabase';

function App() {
  const [story, setStory] = useState<Story | null>(null);
  const [filteredQuestions, setFilteredQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (questions.length === 0) {
      setError('Failed to load questions. Please refresh the page.');
    }
  }, []);

  useEffect(() => {
    const savedStoryId = localStorage.getItem('currentStoryId');
    if (savedStoryId) {
      loadStory(savedStoryId);
    }
  }, []);

  const loadStory = async (storyId: string) => {
    const { data, error } = await supabase
      .from('stories')
      .select('*')
      .eq('id', storyId)
      .maybeSingle();

    if (!error && data) {
      const normalizedRole = data.storyteller_role.toLowerCase() as StorytellerRole;
      const normalizedStory = { ...data, storyteller_role: normalizedRole };
      setStory(normalizedStory);
      filterQuestions(normalizedRole);
    } else {
      localStorage.removeItem('currentStoryId');
    }
  };

  const filterQuestions = (storyteller: StorytellerRole) => {
    const filtered = questions.filter(q => q.role === storyteller);
    setFilteredQuestions(filtered);
    if (filtered.length === 0) {
      setError(`No questions found for role: ${storyteller}`);
    }
  };

  const handleOnboardingComplete = async (storyteller: StorytellerRole) => {
    const { data, error } = await supabase
      .from('stories')
      .insert({
        storyteller_role: storyteller,
        recipient_role: null
      })
      .select()
      .single();

    if (!error && data) {
      setStory(data);
      localStorage.setItem('currentStoryId', data.id);
      filterQuestions(storyteller);
    }
  };

  const handleBack = () => {
    localStorage.removeItem('currentStoryId');
    setStory(null);
    setFilteredQuestions([]);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-blue-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Error Loading Questions</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-[#8B1538] text-white rounded-lg hover:bg-[#6F1129] transition-colors"
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  if (!story) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <QuestionInterface
      story={story}
      questions={filteredQuestions}
      onBack={handleBack}
    />
  );
}

export default App;
