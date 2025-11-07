module Api
  module V1
    class WorkoutsController < ApplicationController
      def index
        render json: []
      end

      def show
        render json: { error: "Workout not found" }, status: :not_found
      end
    end
  end
end